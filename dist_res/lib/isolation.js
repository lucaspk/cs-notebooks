(function(root){
'use strict';
const messaging=typeof module!=='undefined'&&module.exports?require('./messaging.js'):root.DistributedMessaging;
function integer(v,lo,hi,n){if(!Number.isInteger(v)||v<lo||v>hi)throw new Error(n+': inteiro entre '+lo+' e '+hi);}
function choice(v,options,n){if(!options.includes(v))throw new Error(n+': opção inválida');}
function flag(v,n){if(typeof v!=='boolean')throw new Error(n+': booleano obrigatório');}
function breaker({threshold=2,cooldown=3,recover=5,ticks=10,enabled=true}={}){
 integer(threshold,1,4,'threshold');integer(cooldown,1,6,'cooldown');integer(recover,0,12,'recover');integer(ticks,1,16,'ticks');flag(enabled,'enabled');
 const labels={'closed':'fechado','open':'aberto','half-open':'semiaberto'};
 let state='closed',failures=0,until=0,calls=0,blocked=0,successes=0;const events=[];
 for(let t=0;t<ticks;t++){
 if(enabled&&state==='open'&&t>=until)state='half-open';
 const before=state;
 if(enabled&&state==='open'){blocked++;events.push({t,before,after:state,result:'blocked',until});continue;}
 calls++;const ok=t>=recover;let result=ok?'success':'failure';if(ok)successes++;
 if(enabled){if(ok){state='closed';failures=0;}else {failures++;if(before==='half-open'||failures>=threshold){state='open';until=t+cooldown;}}}
 events.push({t,before,after:state,result,until});
 }
 return {calls,blocked,successes,state,events,rows:[...events.map(e=>['t='+e.t,labels[e.before],e.result==='blocked'?'rejeitada localmente':e.result==='success'?'dependência respondeu':'dependência falhou',labels[e.after]+(e.after==='open'?' até t='+e.until:'')]),['Balanço',ticks+' solicitações',calls+' chamadas / '+blocked+' bloqueadas',successes+' sucessos; sem retry automático']]};
}
function bulkheads({mode='isolated',capacity=4,reserved=2,slow=6,deadline=4}={}){
 choice(mode,['shared','isolated'],'mode');integer(capacity,3,8,'capacity');integer(reserved,1,2,'reserved');integer(slow,1,10,'slow');integer(deadline,1,10,'deadline');
 // Todos chegam em t=0: quatro chamadas A antes de duas B. Sem fila: excesso rejeitado.
 const used={shared:0,a:0,b:0},events=[];
 for(const key of ['a','a','a','a','b','b']){const pool=mode==='shared'?'shared':key,limit=mode==='shared'?capacity:key==='a'?capacity-reserved:reserved,admitted=used[pool]<limit;if(admitted)used[pool]++;const duration=key==='a'?slow:1;events.push({key,pool,admitted,duration,ontime:admitted&&duration<=deadline});}
 const admitted=events.filter(e=>e.admitted).length,ontime=events.filter(e=>e.ontime).length,bserved=events.filter(e=>e.key==='b'&&e.ontime).length;
 return {admitted,ontime,bserved,rejected:6-admitted,events,rows:[...events.map((e,i)=>['Chamada '+(i+1)+' / '+e.key,e.pool,e.admitted?'ocupação até t='+e.duration:'rejeitada sem fila',e.ontime?'concluída no prazo':e.admitted?'efeito termina após prazo; slot continua ocupado':'sem execução']),['Isolamento','capacidade total '+capacity,bserved+'/2 chamadas B no prazo','Reserva B '+reserved+'; não cria capacidade nem cancela A']]};
}
function saga({fail='shipping',compensate=true,refundfail=true,retry=true}={}){
 choice(fail,['none','payment','shipping'],'fail');flag(compensate,'compensate');flag(refundfail,'refundfail');flag(retry,'retry');
 let reserved=true,charged=false,shipped=false,refunded=false,pending=false;const rows=[['Reserva','transação estoque','confirmada','Mudança já visível fora da saga']];
 if(fail!=='payment'){charged=true;rows.push(['Cobrança','transação pagamento','confirmada','Reserva e cobrança não são um commit global']);if(fail!=='shipping'){shipped=true;rows.push(['Entrega','expedição','confirmada','Caminho de sucesso termina aqui']);}}
 if(fail!=='none'){
 rows.push(['Falha de negócio',fail==='payment'?'pagamento':'expedição','sem efeito nesta etapa','Efeitos anteriores continuam duráveis']);
 if(compensate){if(charged){if(refundfail){pending=true;rows.push(['Estorno','primeira tentativa','falhou antes de aplicar','Intenção durável permanece pendente']);}else {refunded=true;rows.push(['Estorno','primeira tentativa','confirmado','Nova operação; cobrança original permanece no histórico']);}
 if(pending&&retry){refunded=true;pending=false;rows.push(['Estorno após retomada','mesmo ID de compensação','confirmado','Reexecução idempotente assumida']);}}
 // Neste workflow a liberação independe do estorno: pode prosseguir mesmo pendente.
 reserved=false;rows.push(['Liberação','estoque','reserva liberada','Não restaura versões antigas de outros pedidos']);}
 }
 const net=charged&&!refunded?10:0,status=shipped?'completed':!reserved&&net===0?'compensated':'incomplete';
 rows.push(['Estado de negócio','saldo cobrado '+net,'reserva '+(reserved?'ativa':'livre')+' / '+status,pending?'Estorno pendente: exigir acompanhamento':'Histórico das ações não é apagado']);
 return {reserved,charged,shipped,refunded,pending,net,status,rows};
}
function degradation({mode='priority',budget=8,critical=4,optional=4}={}){
 choice(mode,['full','priority','shed'],'mode');integer(budget,1,24,'budget');integer(critical,1,8,'critical');integer(optional,0,8,'optional');
 // Orçamento por janela. Núcleo custa1; enriquecimento custa2 e não é requisito do núcleo.
 let remaining=budget,servedcritical=0,servedoptional=0;const rows=[];
 const jobs=mode==='full'?[...Array(optional).fill('optional'),...Array(critical).fill('critical')]:[...Array(critical).fill('critical'),...(mode==='shed'?[]:Array(optional).fill('optional'))];
 for(const [i,key] of jobs.entries()){const cost=key==='critical'?1:2,admitted=remaining>=cost;if(admitted){remaining-=cost;if(key==='critical')servedcritical++;else servedoptional++;}rows.push(['Item '+(i+1),key==='critical'?'essencial / custo1':'opcional / custo2',admitted?'atendido':'rejeitado sem fila','saldo '+remaining]);}
 const rejected=critical+optional-servedcritical-servedoptional;
 rows.push(['Resultado',servedcritical+'/'+critical+' essenciais',servedoptional+'/'+optional+' opcionais',rejected+' não atendidos / saldo '+remaining]);
 return {servedcritical,servedoptional,rejected,remaining,used:budget-remaining,rows};
}
function correlated({placement='spread',failure='zone',demand=5,capacity=3,common=false}={}){
 choice(placement,['packed','spread'],'placement');choice(failure,['node','zone','none'],'failure');integer(demand,1,12,'demand');integer(capacity,1,6,'capacity');flag(common,'common');
 const zones=placement==='spread'?['a','b','c']:['a','a','a'];const nodes=zones.map((zone,i)=>({id:i,zone,alive:!common&&!(failure==='node'&&i===0)&&!(failure==='zone'&&zone==='a')}));
 const survivors=nodes.filter(n=>n.alive).length,available=survivors*capacity,served=Math.min(demand,available);
 return {nodes,survivors,available,served,rejected:demand-served,rows:[...nodes.map(n=>['Réplica '+n.id,'zona '+n.zone,n.alive?'disponível':'indisponível',common?'Dependência comum derruba todos':failure==='zone'?'Zona a é domínio da falha':failure==='node'?'Só nó0 falha':'Sem falha local']),['Capacidade sobrevivente',available+' unidades',served+'/'+demand+' atendidas',(demand-served)+' rejeitadas; réplica viva não garante capacidade suficiente']]};
}
function design({deadline=8,retry=6,ttl=5,atomic=true,inbox=true,relay=true}={}){
 integer(deadline,1,12,'deadline');integer(retry,3,12,'retry');integer(ttl,1,12,'ttl');flag(atomic,'atomic');flag(inbox,'inbox');flag(relay,'relay');
 // Pedido+intenção sempre atômicos. atomic controla apenas registro do ID junto do negócio.
 const committedat=2,admitted=retry<=deadline,retained=atomic&&retry<committedat+ttl,orders=1+(admitted&&!retained?1:0);
 const outcomes=Array.from({length:orders},()=>messaging.outbox({mode:'outbox',crash:'after-publish',retry:relay,inbox}));
 const publications=outcomes.reduce((n,r)=>n+r.publications,0),effects=outcomes.reduce((n,r)=>n+r.effects,0),pending=outcomes.filter(r=>r.pending).length;
 const safe=orders===1&&effects===1,known=admitted;
 return {admitted,retained,orders,publications,effects,pending,safe,known,rows:[['Pedido inicial','t=2: commit / resposta perdida','1 pedido + intenção duráveis',atomic?'ID+parâmetros+resultado no mesmo commit':'Falha antes de gravar ID; pedido e intenção sobrevivem'],['Segunda tentativa','t='+retry,admitted?(retained?'replay do resultado':'novo pedido aceito'):'nem enviada: prazo esgotado','Marcador válido em [2,'+(2+ttl)+'); mesma chave e corpo'],['Relay','falha após publicação inicial',publications+' publicações / '+pending+' intenções pendentes',relay?'Retoma e republica cada evento com mesmo ID':'Não retoma nesta agenda'],['Consumidor',inbox?'inbox+efeito atômicos':'sem inbox',effects+' efeitos para '+orders+' pedidos','Inbox não une IDs distintos gerados por pedido duplicado'],['Contrato','no máximo1 pedido e1 efeito',safe?'preservado neste traço':'violado neste traço',known?'Cliente recebe resposta da segunda tentativa':'Cliente permanece sem resultado; consultar antes de nova operação']]};
}
const api={breaker,bulkheads,saga,degradation,correlated,design};root.DistributedIsolation=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
