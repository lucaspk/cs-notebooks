(function(root){
'use strict';
function integer(v,lo,hi,name){if(!Number.isInteger(v)||v<lo||v>hi)throw new Error(name+': inteiro entre '+lo+' e '+hi);return v;}
function choice(v,values,name){if(!values.includes(v))throw new Error(name+': opção inválida');return v;}
function flag(v,name){if(typeof v!=='boolean')throw new Error(name+': booleano obrigatório');return v;}
function delivery({mode='after',crash='after-effect',lost=false,dedupe=true}={}){
 choice(mode,['before','after'],'mode');choice(crash,['none','before-effect','after-effect','after-ack'],'crash');flag(lost,'lost');flag(dedupe,'dedupe');
 let ack=false,effects=0;const trace=[],sequence=mode==='before'?['ack','effect']:['effect','ack'];
 for(const action of sequence){if(action==='effect'&&crash==='before-effect'){trace.push(['Falha','antes do efeito','processo encerra','Persistência anterior sobrevive']);break;}
 if(action==='ack'){ack=!lost;trace.push(['ACK inicial','consumidor → broker',ack?'recebido':'perdido','Confirma esta entrega, não a transação do produtor']);}
 else {effects++;trace.push(['Efeito inicial','transação local','confirmado','Marcador de inbox acompanha efeito quando dedupe ativo']);}
 if((action==='effect'&&crash==='after-effect')||(action==='ack'&&crash==='after-ack')){trace.push(['Falha','após '+action,'processo encerra','Não desfaz efeitos ou ACK recebido']);break;}
 }
 const initialEffects=effects,redelivered=!ack;
 if(redelivered){if(!dedupe||effects===0)effects++;trace.push(['Reentrega','após reinício',dedupe&&initialEffects?'efeito suprimido':'efeito confirmado','Reentrega e ACK final sem falhas']);ack=true;}
 return {initialEffects,effects,redelivered,ack,rows:[...trace,['Resultado',redelivered?'2 entregas':'1 entrega',effects+' efeitos',effects===0?'Mensagem removida sem efeito':effects>1?'Efeito duplicado':'Um efeito neste traço']]};
}
function outbox({mode='outbox',crash='after-publish',retry=true,consumercrash=false,inbox=true}={}){
 choice(mode,['direct','outbox'],'mode');choice(crash,['none','before-commit','after-commit','after-publish'],'crash');flag(retry,'retry');flag(consumercrash,'consumercrash');flag(inbox,'inbox');
 const committed=crash!=='before-commit',intent=committed&&mode==='outbox';let publications=committed&&crash!=='after-commit'?1:0,marked=intent&&publications===1&&crash!=='after-publish';
 const rows=[['Transação local','pedido + intenção',committed?'pedido confirmado':'rollback',intent?'Outbox persistida no mesmo commit':'Sem intenção durável'],['Primeira publicação','broker durável',publications,crash==='after-publish'?'Falha antes de marcar enviada':'Publicação depois do commit']];
 if(intent&&!marked&&retry){publications++;marked=true;rows.push(['Relay após reinício','intenção pendente','publicou e marcou','Pode repetir publicação que já chegou']);}
 const deliveries=publications+(consumercrash&&publications>0?1:0),effects=inbox?Math.min(1,deliveries):deliveries;
 rows.push(['Consumidor','entregas '+deliveries,effects+' efeitos',inbox?'ID + efeito no mesmo commit local':'Cada entrega produz novo efeito'],['Pendente','outbox',intent&&!marked?'sim':'não','Consumidor pode falhar após efeito e antes do ACK']);
 return {committed,intent,publications,marked,deliveries,effects,pending:intent&&!marked,rows};
}
function ordering({routing='key',workers=1,slow=4}={}){
 choice(routing,['key','split'],'routing');integer(workers,1,2,'workers');integer(slow,1,8,'slow');
 const messages=[{id:'a1',key:'a',op:'add',duration:slow},{id:'a2',key:'a',op:'double',duration:1},{id:'b1',key:'b',op:'add',duration:1},{id:'b2',key:'b',op:'double',duration:1}];
 const free=[Array(workers).fill(0),Array(workers).fill(0)];
 const events=messages.map((m,i)=>{const partition=routing==='key'?(m.key==='a'?0:1):i%2,slots=free[partition],worker=slots.indexOf(Math.min(...slots)),start=slots[worker],end=start+m.duration;slots[worker]=end;return {...m,index:i,partition,worker,start,end};}).sort((a,b)=>a.end-b.end||a.index-b.index);
 const values={a:0,b:0};for(const e of events){values[e.key]=e.op==='add'?values[e.key]+1:values[e.key]*2;e.value=values[e.key];}
 return {events,values,ordered:values.a===2&&values.b===2,rows:[...events.map(e=>[e.id+' / p'+e.partition+' / worker '+e.worker,'['+e.start+','+e.end+']',e.key+'='+e.value,e.op==='add'?'+1':'×2']),['Ordem por chave','resultado esperado a=2, b=2','a='+values.a+', b='+values.b,'FIFO de retirada não garante ordem de conclusão com vários workers']]};
}
function pressure({arrivals=3,service=2,capacity=4,ticks=6,policy='backpressure'}={}){
 integer(arrivals,0,8,'arrivals');integer(service,1,6,'service');integer(capacity,1,12,'capacity');integer(ticks,1,12,'ticks');choice(policy,['buffer','reject','backpressure'],'policy');
 let internal=0,external=0,rejected=0,served=0,peak=0;const snapshots=[];
 for(let t=1;t<=ticks;t++){
 external+=arrivals;const admit=policy==='buffer'?external:Math.min(external,Math.max(0,capacity-internal));internal+=admit;external-=admit;
 if(policy==='reject'){rejected+=external;external=0;}
 peak=Math.max(peak,internal);const completed=Math.min(service,internal);internal-=completed;served+=completed;snapshots.push({t,admit,completed,internal,external,rejected,served});
 }
 const generated=arrivals*ticks;
 return {generated,internal,external,rejected,served,peak,snapshots,rows:[...snapshots.map(s=>['Tick '+s.t,'admite '+s.admit+' / serve '+s.completed,'interna '+s.internal+' / externa '+s.external,'rejeitados acumulados '+s.rejected]),['Conservação','gerados '+generated,'servidos '+served+' / pendentes '+(internal+external),'Gerados = servidos + interna + externa + rejeitados'],['Pico interno','antes do serviço',peak,policy==='buffer'?'Capacidade ignorada; buffer sem limite no modelo':'Fila limitada a '+capacity+'; demanda externa não desaparece']]};
}
const api={delivery,outbox,ordering,pressure};root.DistributedMessaging=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
