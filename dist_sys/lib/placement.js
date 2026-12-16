(function(root){
'use strict';
function integer(v,min,max){if(!Number.isInteger(v)||v<min||v>max)throw new RangeError('Inteiro fora do domínio');return v;}
function choice(v,all){if(!all.includes(v))throw new RangeError('Opção inválida');return v;}
function boolean(v){if(typeof v!=='boolean')throw new RangeError('Booleano esperado');return v;}
const hash=k=>(5*k+1)%12;
function partition({shards=3,scheme='range',hot=5,extra=20,low=4,span=3}={}){
 integer(shards,1,4);choice(scheme,['range','hash']);integer(hot,0,11);integer(extra,0,100);integer(low,0,11);integer(span,0,11);const high=Math.min(11,low+span);
 const records=Array.from({length:12},(_,key)=>({key,owner:scheme==='range'?Math.floor(key*shards/12):hash(key)%shards,requests:1+(key===hot?extra:0)}));
 const load=Array.from({length:shards},(_,owner)=>records.filter(r=>r.owner===owner).reduce((s,r)=>s+r.requests,0));
 const selected=records.filter(r=>r.key>=low&&r.key<=high),actual=[...new Set(selected.map(r=>r.owner))].sort();
 // Range metadata prunes intervals. Hash planner only prunes an equality predicate.
 const contacted=scheme==='range'||low===high?actual:Array.from({length:shards},(_,i)=>i);
 return {records,load,actual,contacted,rows:[...records.map(r=>['Chave '+r.key,'Partição '+r.owner,r.requests+' pedidos','h(k)=(5k+1) mod12 = '+hash(r.key)]),...load.map((v,i)=>['Carga','Partição '+i,v+' pedidos','Carga soma frequências, não apenas chaves']),['Consulta inclusiva',low+' até '+high,'Contata '+contacted.join(', '),'Metadados do plano; partições com resultado: '+actual.join(', ')]]};
}
const rings={single:[['A',2],['B',6],['C',10]],virtual:[['A',0],['B',2],['C',4],['A',6],['B',8],['C',10]]};
function successor(h,tokens){return (tokens.find(t=>t[1]>=h)||tokens[0])[0];}
function placement({scheme='ring',layout='single'}={}){
 choice(scheme,['ring','modulo']);choice(layout,['single','virtual']);
 const before=rings[layout].map(t=>t.slice()).sort((a,b)=>a[1]-b[1]);
 const after=[...before,...(layout==='single'?[['D',8]]:[['D',3],['D',9]])].sort((a,b)=>a[1]-b[1]);
 const records=Array.from({length:12},(_,h)=>({h,old:scheme==='ring'?successor(h,before):'ABC'[h%3],next:scheme==='ring'?successor(h,after):'ABCD'[h%4]}));
 const moved=records.filter(r=>r.old!==r.next),load=Array.from('ABCD',id=>records.filter(r=>r.next===id).length);
 return {before,after,records,moved:moved.map(r=>r.h),load,rows:[...records.map(r=>['Hash '+r.h,r.old+' → '+r.next,r.old===r.next?'Permanece':'Move','D entra; A/B/C mantêm identidade']),['Movimento','12 posições amostradas',moved.length+'/12','Não é estimativa estatística para toda carga'],['Tokens do anel',before.map(t=>t.join('@')).join(', '),after.map(t=>t.join('@')).join(', '),scheme==='ring'?'Primeiro token ≥ hash; volta ao início':'Layout do anel ignorado pelo módulo'],['Carga final','A, B, C, D',load.join(', '),'Uma chave por hash; sem pesos ou replicação']]};
}
function migration({stage=4,catchup=true,fencing=true,late=true,route='stale'}={}){
 integer(stage,0,5);boolean(catchup);boolean(fencing);boolean(late);choice(route,['current','stale']);
 let old=1,next=null,owner='A',lateAccepted=false;const rows=[['0 · Início','A é dono','A=1; B=ausente','Uma chave, um escritor autorizado']];
 if(stage>=1){next=old;rows.push(['1 · Snapshot','Copia A para B','A=1; B=1','A segue dono durante a cópia']);}
 if(stage>=2){old=2;rows.push(['2 · Escrita confirmada','A aceita v2','A=2; B=1','Snapshot sozinho ficou desatualizado']);}
 if(stage>=3){if(catchup)next=old;rows.push(['3 · Drenar alterações','Barreira de escrita em A',catchup?'B=2, delta aplicado':'B=1, delta ignorado','Nenhuma outra escrita até a troca']);}
 if(stage>=4){owner='B';rows.push(['4 · Troca de dono','Metadado muda atomicamente para B','B='+next,'Controle de configuração é assumido correto']);if(late){lateAccepted=!fencing;if(lateAccepted)old=3;rows.push(['4 · Cliente antigo tenta v3','A com autorização antiga',lateAccepted?'A confirma v3 isoladamente':'A rejeita escritor antigo','Fencing é verificação da autorização no recurso']);}}
 if(stage>=5){old=null;rows.push(['5 · Limpeza','Apaga dados antigos de A','A=ausente; B='+next,'Metadado de redirecionamento é preservado']);}
 const target=stage<4?'A':route==='current'||fencing?'B':'A';
 const read=target==='A'?old:next,expected=lateAccepted?3:stage>=2?2:1;
 rows.push(['Leitura ao final','Rota '+route+' → '+target,read===null?'Sem dado':String(read),'Última escrita confirmada: '+expected]);
 return {old,next,owner,target,read,expected,lateAccepted,preserved:read===expected,rows};
}
function cap({partition=true,policy='local',permanent=true,heal=6,horizon=5}={}){
 boolean(partition);boolean(permanent);choice(policy,['local','wait','error']);integer(heal,3,10);integer(horizon,2,12);
 // Write at A ends at t1; B's read begins at t2. No later writes.
 const delivered=!partition||!permanent&&horizon>=heal;
 const end=!partition||policy==='local'?2:policy==='wait'&&!permanent?heal:null;
 const completed=end!==null&&end<=horizon;
 const value=completed?(!partition||policy==='wait'?1:0):null;
 const rejected=partition&&policy==='error';
 const eventualResponse=!partition||policy==='local'||policy==='wait'&&!permanent;
 const linearCompatible=!completed||value===1;
 const rows=[['t1 · Escrita','A confirma x=1',partition?'B ainda tem0':'B recebe1 antes do ACK','Cliente recebeu confirmação antes da leitura'],['t2 · Leitura em B',policy,rejected?'Erro explícito':completed?'Retorna '+value+' em t'+end:'Ainda pendente no corte','Erro não satisfaz disponibilidade do registrador'],['Corte t'+horizon,'Estado atual de B',delivered?'x=1':'x=0','Reparo posterior não altera resposta já entregue'],['Contrato do traço','Histórico completado',linearCompatible?'Compatível com linearizabilidade':'Violação: retorna0 após escrita1','Compatibilidade deste traço não prova algoritmo geral'],['Progresso nesta agenda','Resposta normal eventual',eventualResponse?'Sim (conforme agenda declarada)':'Não','Disponibilidade CAP não impõe deadline finito']];
 return {completed,value,end,rejected,eventualResponse,linearCompatible,b:delivered?1:0,rows};
}
const api={partition,placement,migration,cap};root.DistributedPlacement=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
