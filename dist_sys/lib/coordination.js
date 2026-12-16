(function(root){
'use strict';
function n(v,min,max){if(!Number.isInteger(v)||v<min||v>max)throw new RangeError('Inteiro inválido');return v;}
function flag(v){if(typeof v!=='boolean')throw new RangeError('Booleano esperado');return v;}
function pick(v,all){if(!all.includes(v))throw new RangeError('Opção inválida');return v;}
function session({scenario='own',guarantee='both',seen=3,available=1,route='follower'}={}){
 pick(scenario,['own','monotonic']);pick(guarantee,['none','ryw','monotonic','both']);n(seen,0,3);n(available,0,3);pick(route,['follower','leader']);
 const actualRequired=scenario==='own'?2:seen;
 const protects=guarantee==='both'||scenario==='own'&&guarantee==='ryw'||scenario==='monotonic'&&guarantee==='monotonic';
 const required=protects?actualRequired:0,candidate=route==='leader'?3:available;
 const completed=candidate>=required,value=completed?candidate:null;
 return {required,actualRequired,candidate,completed,value,violation:completed&&value<actualRequired,rows:[['Contexto da sessão',scenario==='own'?'Escreveu e recebeu ACK de v2':'Leu anteriormente v'+seen,'Piso semântico: '+actualRequired,'Uma única cadeia de versões; líder tem v3'],['Garantia solicitada',guarantee,'Piso exigido pelo roteador: '+required,'RYW e leituras monotônicas são contratos distintos'],['Destino',route,'Versão disponível: '+candidate,'Prefixos aplicados, não timestamps físicos'],['Nova leitura',completed?'Completa':'Espera',completed?'Retorna v'+value:'Sem resposta no corte',completed&&value<actualRequired?'Viola a propriedade do cenário':'Não há resposta regressiva neste prefixo']]};
}
function twoPhase({vote='yes',failure='partial',recover=false,recovery=8,horizon=5,heuristic=false}={}){
 pick(vote,['yes','no']);pick(failure,['none','before','after','partial']);flag(recover);n(recovery,6,10);n(horizon,0,12);flag(heuristic);
 const state={A:'initial',B:'initial'},rows=[];let decision=null,crashed=false;
 const deliver=(who,why)=>{const before=state[who];if(before==='prepared')state[who]=decision;rows.push([why,who,before+' → '+state[who],before==='abort'&&decision==='commit'?'Conflito irrecuperável por troca silenciosa':'Participante mantém decisão já finalizada']);};
 const event=(t,fn)=>{if(t<=horizon)fn();};
 event(1,()=>{state.A='prepared';rows.push(['t1 · Prepare','A','YES durável; prepared','Não pode abortar unilateralmente depois do YES']);});
 event(2,()=>{state.B=vote==='yes'?'prepared':'abort';rows.push(['t2 · Prepare','B',vote==='yes'?'YES durável; prepared':'NO; abort local','Commit exige todos YES']);if(failure==='before')crashed=true;});
 event(3,()=>{if(!crashed){decision=vote==='yes'?'commit':'abort';rows.push(['t3 · Log do coordenador','C',decision+' durável','Decisão persistida antes de enviar']);if(failure==='after')crashed=true;}});
 event(4,()=>{if(!crashed){deliver('A','t4 · Decisão');if(failure==='partial')crashed=true;}});
 event(5,()=>{if(!crashed)deliver('B','t5 · Decisão');if(heuristic&&state.B==='prepared'){state.B='abort';rows.push(['t5 · Timeout inseguro','B','Abort unilateral','Silêncio não prova decisão abort']);}});
 if(crashed&&recover)event(recovery,()=>{crashed=false;if(decision===null)decision='abort';rows.push(['t'+recovery+' · Recuperação','C',decision+' durável','Sem decisão anterior, abort é seguro nesta agenda']);deliver('A','Reenvio');deliver('B','Reenvio');});
 const finals=Object.values(state).filter(x=>x==='commit'||x==='abort');
 const agreement=!(finals.includes('commit')&&finals.includes('abort'));
 const decisionCompatible=!Object.values(state).some(x=>(x==='commit'||x==='abort')&&decision!==null&&x!==decision);
 const blocked=Object.values(state).filter(x=>x==='prepared').length;
 rows.push(['Corte t'+horizon,'A='+state.A+'; B='+state.B,blocked+' participante(s) prepared','Prepared não significa commit visível simultaneamente']);
 rows.push(['Segurança','Decisões finais',agreement&&decisionCompatible?'Compatíveis':'Violação','Bloqueio e divergência de decisão são fenômenos diferentes']);
 return {state,decision,crashed,blocked,agreement,decisionCompatible,rows};
}
function invariant({capacity=5,a=3,b=3,rights=2,policy='local',partition=true}={}){
 n(capacity,1,10);n(a,0,10);n(b,0,10);n(rights,0,10);pick(policy,['local','serial','escrow']);flag(partition);
 const rightsA=Math.min(rights,capacity),rightsB=capacity-rightsA;
 const acceptedA=a<=(policy==='escrow'?rightsA:capacity);
 let statusB='rejected';if(policy==='serial'&&partition)statusB='pending';else if(b<=(policy==='escrow'?rightsB:policy==='serial'?capacity-(acceptedA?a:0):capacity))statusB='accepted';
 const acceptedB=statusB==='accepted',total=(acceptedA?a:0)+(acceptedB?b:0);
 const events=[...Array.from({length:acceptedA?a:0},(_,i)=>'A'+i),...Array.from({length:acceptedB?b:0},(_,i)=>'B'+i)];
 return {rightsA,rightsB,acceptedA,acceptedB,statusB,total,events,valid:total<=capacity,rows:[['Invariante','Capacidade '+capacity,'Reservas confirmadas ≤ capacidade','Operação indivisível: aceita pedido inteiro ou rejeita'],['A pede '+a,policy,acceptedA?'Confirma':'Rejeita','Direitos A='+rightsA+' (só usados em escrow)'],['B pede '+b,policy,statusB,'Direitos B='+rightsB+'; serial consulta autoridade A'],['Merge por união','Eventos únicos A/B',events.length+' unidades','União converge e não duplica IDs, mas pode exceder teto'],['Invariante global','Total '+total,total<=capacity?'Preservado':'Violado','Partição afeta serial; escrow usa direitos prealocados']]};
}
function project({stock=1,mode='local',partition=true,healed=false,retry=true,dedupe=true,guard=true}={}){
 n(stock,1,4);pick(mode,['local','leader']);for(const v of [partition,healed,retry,dedupe,guard])flag(v);
 const ledger={A:[],B:[]},cache={A:new Map(),B:new Map()},effects=[],trace=[];let seq=0;
 function invoke(origin,id){
  if(origin==='B'&&mode==='leader'&&partition){trace.push(['Pedido '+id,'B → A','Pendente por isolamento','Nenhum efeito novo']);return;}
  const target=mode==='leader'?'A':origin;
  if(dedupe&&cache[target].has(id)){trace.push(['Repetição '+id,target,cache[target].get(id)?'Reenvia confirmação':'Reenvia rejeição','ID, resultado e efeito armazenados atomicamente']);return;}
  const ok=ledger[target].length<stock;
  cache[target].set(id,ok);
  if(ok){const record={effect:++seq,id,origin};ledger[target].push(record);effects.push(record);if(!partition){ledger.A=effects.slice();ledger.B=effects.slice();}}
  trace.push(['Pedido '+id,target,ok?'Reserva confirmada (efeito '+seq+')':'Sem estoque','Estoque local restante: '+(stock-ledger[target].length)]);
 }
 invoke('A','a');const token=effects.find(e=>e.id==='a')?.effect;
 trace.push(['Falha da resposta','Primeira confirmação de a','Cliente não recebeu ACK','Efeito durável não foi desfeito']);
 if(retry)invoke('A','a');invoke('B','b');
 if(healed){ledger.A=effects.slice();ledger.B=effects.slice();trace.push(['Reconciliação','União por ID de efeito',effects.length+' efeitos em ambas','Pedidos bloqueados não são reexecutados automaticamente']);}
 const view=ledger.B,completed=!guard||view.some(e=>e.effect===token),read=completed?stock-view.length:null;
 const duplicates=effects.filter(e=>e.id==='a').length>1;
 const preserved=effects.length<=stock,visibleOwn=view.some(e=>e.effect===token);
 trace.push(['Leitura da sessão a','B após operações',completed?'Saldo '+read:'Espera pelo contexto de a',guard?'Exige efeito da própria escrita':'Pode omitir a própria reserva']);
 trace.push(['Auditoria','Reservas reais '+effects.length+' / estoque '+stock,preserved?'Teto preservado':'Overselling','Convergência não desfaz confirmação indevida']);
 trace.push(['Identidade do pedido','a',duplicates?'Mais de um efeito':'No máximo um efeito','Deduplicação por operação difere de união por efeito']);
 return {ledger,effects,duplicates,preserved,completed,read,visibleOwn,rows:trace};
}
const api={session,twoPhase,invariant,project};root.DistributedCoordination=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
