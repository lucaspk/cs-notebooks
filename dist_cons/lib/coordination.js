(function(root){
'use strict';
function integer(v,lo,hi,n){if(!Number.isInteger(v)||v<lo||v>hi)throw new Error(n+': inteiro entre '+lo+' e '+hi);}
function choice(v,options,n){if(!options.includes(v))throw new Error(n+': opção inválida');}
function flag(v,n){if(typeof v!=='boolean')throw new Error(n+': booleano obrigatório');}
function agreement({a=0,b=1,left='0',right='0'}={}){
 integer(a,0,1,'a');integer(b,0,1,'b');choice(left,['none','0','1','2'],'left');choice(right,['none','0','1','2'],'right');
 const proposals=[a,b],decisions=[left,right].map(v=>v==='none'?null:Number(v)),made=decisions.filter(v=>v!==null),agreed=new Set(made).size<=1,valid=made.every(v=>proposals.includes(v)),complete=made.length===2;
 return {proposals,decisions,agreed,valid,complete,rows:[...decisions.map((v,i)=>['Processo '+(i?'B':'A'),'propôs '+proposals[i],v===null?'ainda sem decisão':'decidiu '+v,'Decisões são declaradas irrevogáveis neste prefixo']),['Acordo','não há decisões diferentes',agreed?'preservado':'violado','A e B são corretos; silêncio não é decisão'],['Validade','decidir só valor proposto',valid?'preservada':'violada','Contrato adotado: validade por origem'],['Progresso','duas decisões neste prefixo',complete?'observado':'ainda não observado','Prefixo finito não prova término para todas as execuções']]};
}
function detector({interval=2,timeout=3,delay=4,observe=3,crashed=false}={}){
 integer(interval,1,4,'interval');integer(timeout,1,8,'timeout');integer(delay,0,8,'delay');integer(observe,0,16,'observe');flag(crashed,'crashed');
 const received=[{sent:0,arrival:0}],pending=[];
 if(!crashed)for(let sent=interval;sent<=observe;sent+=interval){const e={sent,arrival:sent+delay};(e.arrival<=observe?received:pending).push(e);}
 const latest=Math.max(...received.map(e=>e.arrival)),age=observe-latest,suspected=age>=timeout;
 return {received,pending,latest,age,suspected,falsepositive:suspected&&!crashed,rows:[['Estado real',crashed?'crash logo após t=0':'processo correto','Recepção inicial em t=0','Estado real é visível só no modelo'],...received.slice(1).map(e=>['Heartbeat','envio '+e.sent+' / chegada '+e.arrival,'recebido','Recepção no instante observado precede avaliação do timeout']),['Observador','t='+observe+' / última chegada '+latest,suspected?'suspeita':'sem suspeita','Idade '+age+'; suspeita se idade ≥ '+timeout],['Evidência',pending.length+' heartbeats em trânsito',suspected&&!crashed?'falso positivo neste traço':crashed&&suspected?'crash suspeitado neste traço':'sem conclusão de falha','Heartbeat atrasado e crash podem produzir silêncio igual']]};
}
function election({split=true,policy='majority',durable=true,restart=true}={}){
 flag(split,'split');choice(policy,['majority','local'],'policy');flag(durable,'durable');flag(restart,'restart');
 const votes=Object.fromEntries('abcde'.split('').map(n=>[n,null])),records=[],results=[];
 const requests=[{candidate:'a',members:split?['a','b']:['a','b','c']},{candidate:'c',members:['c','d','e']}];
 for(const [i,request] of requests.entries()){
 if(i===1&&restart){if(!durable)votes.c=null;records.push(['Reinício de c','mesmo mandato2',durable?'voto anterior recuperado':'voto anterior esquecido','Nenhum novo mandato é criado pelo reinício']);}
 const granted=[];for(const node of request.members){const accepted=votes[node]===null||votes[node]===request.candidate;if(accepted){votes[node]=request.candidate;granted.push(node);}records.push(['Voto de '+node,'mandato2 / candidato '+request.candidate,accepted?'concedido':'recusado','Um voto por mandato exige estado persistente']);}
 const needed=policy==='majority'?3:Math.floor(request.members.length/2)+1,elected=granted.length>=needed;results.push({...request,granted,needed,elected});
 records.push(['Candidato '+request.candidate,granted.join(',')+' / precisa '+needed,elected?'se declara eleito':'não eleito',policy==='majority'?'Configuração fixa de5 votantes':'Regra local insegura: redefine o eleitorado']);
 }
 const elected=results.filter(r=>r.elected).map(r=>r.candidate);
 return {results,elected,votes,safe:elected.length<=1,rows:[...records,['Segurança eleitoral','mesmo mandato2',elected.length+' eleitos',elected.length>1?'Violação: dois eleitos no mesmo mandato':'Não demonstra completude de log nem consenso']]};
}
function quorums({first=3,second=3,offset=2}={}){
 integer(first,1,5,'first');integer(second,1,5,'second');integer(offset,0,4,'offset');
 const nodes=['a','b','c','d','e'],a=nodes.slice(0,first),b=Array.from({length:second},(_,i)=>nodes[(i+offset)%5]),intersection=a.filter(n=>b.includes(n)),lower=Math.max(0,first+second-5),guaranteed=first+second>5;
 return {a,b,intersection,lower,guaranteed,rows:[['Conjunto Q1',first+' votos',a.join(','),'Configuração fixa: a,b,c,d,e'],['Conjunto Q2',second+' votos / deslocamento '+offset,b.join(','),'Nós distintos dentro de cada conjunto'],['Interseção concreta',intersection.length+' nós',intersection.join(',')||'vazia','Este par pode intersectar mesmo sem garantia geral'],['Garantia para quaisquer pares','|Q1|+|Q2|>5',guaranteed?'interseção obrigatória':'pode haver conjuntos disjuntos','Limite inferior '+lower+'; interseção sozinha não escolhe valor']]};
}
function leases({lease=5,pause=6,transit=0,policy='once'}={}){
 integer(lease,2,10,'lease');integer(pause,0,10,'pause');integer(transit,0,8,'transit');choice(policy,['once','recheck','authority'],'policy');
 const checked=1,sent=checked+pause,arrival=sent+transit,clientallows=policy==='once'||sent<lease,accepted=clientallows&&(policy!=='authority'||arrival<lease),stale=accepted&&arrival>=lease,last=stale?'old':'new';
 return {checked,sent,arrival,clientallows,accepted,stale,last,rows:[['Concessão antiga','t=0 / validade [0,'+lease+')','A recebe lease','Autoridade usa relógio global didático'],['Checagem inicial','t=1','válida','Pausa após checar não congela o tempo'],['Novo titular B','t='+lease,'concessão + escrita nova','No limite a concessão de A já expirou'],['Titular antigo A','envia '+sent+' / chegaria '+arrival,!clientallows?'cliente não envia':accepted?'recurso aceita escrita antiga':'recurso rejeita escrita expirada',policy==='once'?'Recurso confia na checagem inicial':policy==='recheck'?'Cliente recheca antes de enviar; rede pode atrasar':'Recurso valida expiração atomicamente ao aplicar'],['Estado final',last==='old'?'valor antigo':'valor novo',stale?'sobrescrita por titular expirado':'sem sobrescrita expirada neste traço','Validar prazo exige relógio/autoridade compatível; fencing usa outra regra']]};
}
function fencing({gate='atomic',oldfirst=false,forget=false}={}){
 choice(gate,['atomic','split','none'],'gate');flag(oldfirst,'oldfirst');flag(forget,'forget');
 let max=0,value=0;const events=[],ops=oldfirst?[{owner:'old',token:1,value:10},{owner:'new',token:2,value:20}]:[{owner:'new',token:2,value:20},{owner:'old',token:1,value:10}];
 // Em split ambas checam antes de qualquer aplicação, quando max ainda é0.
 const prechecked=ops.map(op=>op.token>=max);
 for(const [i,op] of ops.entries()){
 if(i===1&&forget){max=0;events.push({kind:'restart'});}
 const accepted=gate==='none'||(gate==='split'?prechecked[i]:op.token>=max);
 if(accepted){value=op.value;max=Math.max(max,op.token);}events.push({kind:'write',...op,accepted,max});
 }
 const stale=!oldfirst&&events.at(-1).accepted;
 return {events,max,value,stale,rows:[['Emissão de tokens','A recebe1; depois B recebe2','ordem monotônica assumida','Emissor correto não é implementado neste lab'],...(gate==='split'?[['Checagens antecipadas','A1 e B2 com max0','ambas passam','Check separado da escrita permite TOCTOU']]:[]),...events.map(e=>e.kind==='restart'?['Reinício do recurso','antes da segunda aplicação','max esquecido; valor preservado','Modo propositalmente inseguro sem persistência']:['Escrita '+(e.owner==='old'?'A antiga':'B nova'),'token '+e.token,e.accepted?'aceita / valor '+e.value:'rejeitada','maior token visto '+e.max]),['Estado final','valor '+value,stale?'escrita antiga após nova aceita':'sem regressão de titular neste traço','Tokens iguais são permitidos; fencing não deduplica operações']]};
}
function limits({environment='async',delay=6,horizon=4,gst=2,policy='wait'}={}){
 choice(environment,['async','eventual'],'environment');integer(delay,1,12,'delay');integer(horizon,1,12,'horizon');integer(gst,0,10,'gst');choice(policy,['wait','guess'],'policy');
 const arrival=environment==='eventual'?Math.min(delay,gst+1):delay,delivered=arrival<=horizon;
 // Negociação ideal ao receber: ambos adotam o valor0 proposto por A. Não é protocolo tolerante a falha.
 const decisions=delivered?[0,0]:policy==='guess'?[0,1]:[null,null],agreed=decisions[0]===null||decisions[0]===decisions[1],complete=decisions.every(v=>v!==null);
 return {arrival,delivered,decisions,agreed,complete,rows:[['Hipótese',environment==='async'?'atraso finito escolhido, sem teto global':'após GST, entrega em até1 tick','A propõe0 / B propõe1','Nenhum crash é executado nesta agenda'],['Mensagem decisiva','chega em t='+arrival,delivered?'entregue no horizonte':'ainda em trânsito',environment==='eventual'?'min(atraso escolhido,GST+1); GST conhecido só no modelo':'Atraso escolhido não é limite de todas as execuções'],['Prefixo observado','até t='+horizon,complete?'A decide'+decisions[0]+' / B decide'+decisions[1]:'ambos esperam',agreed?'Sem desacordo neste prefixo':'Desacordo por decidir cada proposta no silêncio'],['Escopo lógico','agenda finita','não é prova de FLP','Espera observada não prova execução infinita; sucesso não prova término universal']]};
}
const api={agreement,detector,election,quorums,leases,fencing,limits};root.DistributedCoordination=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
