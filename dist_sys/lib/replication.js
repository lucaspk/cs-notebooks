(function(root){
'use strict';
function n(v,key,min,max){if(!Number.isInteger(v)||v<min||v>max)throw new RangeError(key+' inválido');return v;}
function schedule({count=3,gap=4,lag=3,apply=2}={}){
 n(count,'count',1,5);n(gap,'gap',1,10);n(lag,'lag',1,10);n(apply,'apply',1,10);
 let previous=0;
 return Array.from({length:count},(_,i)=>{const start=i*gap,local=start+1,receive=local+lag,applied=Math.max(receive,previous)+apply;previous=applied;return {id:i+1,start,local,receive,applied};});
}
function leader({count=3,gap=4,lag=3,apply=2,read=7,route='follower'}={}){
 n(read,'read',0,100);if(!['leader','follower'].includes(route))throw new RangeError('Rota inválida');
 const log=schedule({count,gap,lag,apply});const local=log.filter(w=>w.local<=read).length,durable=log.filter(w=>w.receive<=read).length,applied=log.filter(w=>w.applied<=read).length;
 const value=route==='leader'?local:applied;
 return {log,local,durable,applied,value,rows:[...log.map(w=>['v'+w.id,'L grava/ACK '+w.local+' ms','F durável '+w.receive+' ms; aplica '+w.applied+' ms','Escrita atribui x='+w.id]),['Corte '+read+' ms','L: x='+local,'F durável até v'+durable+'; visível x='+applied,'Eventos no corte são incluídos'],['Leitura',route==='leader'?'Líder':'Seguidor','Retorna x='+value,value<local?'Leitura atrasada neste corte':'Alcançou líder neste corte'],['Contrato','ACK local não espera réplica','Durável e aplicado são etapas distintas','Não há eleição, failover ou escrita em seguidor']]};
}
function durability({count=3,gap=4,lag=3,apply=2,crash=7,mode='async'}={}){
 n(crash,'crash',0,100);if(!['async','durable','applied'].includes(mode))throw new RangeError('Modo inválido');
 const log=schedule({count,gap,lag,apply}).map(w=>({...w,ack:mode==='async'?w.local:(mode==='durable'?w.receive:w.applied)+lag}));
 const acknowledged=log.filter(w=>w.ack<=crash).map(w=>w.id);
 const survived=log.filter(w=>w.receive<=crash).map(w=>w.id);
 const lost=acknowledged.filter(id=>!survived.includes(id));
 const unknown=survived.filter(id=>!acknowledged.includes(id));
 return {log,acknowledged,survived,lost,unknown,rows:[...log.map(w=>['v'+w.id,'Local '+w.local+'; durável F '+w.receive+' ms','Aplica F '+w.applied+'; ACK cliente '+w.ack+' ms',w.local>crash?'Não gravada antes da falha':w.receive<=crash?'Preservada no sobrevivente':'Só existia no líder']),['Falha em '+crash+' ms','Líder perdido; seguidor preservado','Eventos no instante da falha ocorrem primeiro','Tráfego restante é descartado na troca de época'],['Resultado','ACKs: '+(acknowledged.join(', ')||'nenhum'),'Sobrevivem: '+(survived.join(', ')||'nenhuma'),'ACKs perdidos: '+(lost.join(', ')||'nenhum')],['Incerteza','Preservadas sem ACK: '+(unknown.join(', ')||'nenhuma'),'Replay posterior aplica todo prefixo durável','Sem ACK não significa sem efeito'],['Limite','Política '+mode,'Nenhuma proteção contra perda de ambas as cópias','Promoção e fencing corretos são hipóteses, não implementados']]};
}
const api={schedule,leader,durability};root.DistributedReplication=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
