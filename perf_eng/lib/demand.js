(function(root){
'use strict';
const num=(v,name,min,max)=>{if(!Number.isInteger(v)||v<min||v>max)throw new RangeError(name+': inteiro entre '+min+' e '+max);return v;};
const choice=(v,name,values)=>{if(!values.includes(v))throw new RangeError(name+': '+values.join(', '));return v;};
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const f=x=>Number.isFinite(x)?Number(x.toFixed(3)):String(x);
function pools({count=6,workers=2,cores=2,cpu=10,io=30}={}){
 num(count,'count',1,24);num(workers,'workers',1,8);num(cores,'cores',1,8);num(cpu,'cpu',1,50);num(io,'io',0,100);
 const slots=Array(workers).fill(0),cpus=Array(cores).fill(0),jobs=[];
 for(let i=0;i<count;i++){
  const w=slots.indexOf(Math.min(...slots)),start=slots[w],c=cpus.indexOf(Math.min(...cpus)),cpuStart=Math.max(start,cpus[c]),cpuEnd=cpuStart+cpu,finish=cpuEnd+io;
  cpus[c]=cpuEnd;slots[w]=finish;jobs.push({id:i+1,start,cpuStart,cpuEnd,finish,wait:start,cpuWait:cpuStart-start});
 }
 const end=Math.max(...slots),wait=mean(jobs.map(j=>j.wait)),response=mean(jobs.map(j=>j.finish));
 return {jobs,end,wait,response,rows:[['Lote',count,'requisições','todas chegam em 0'],['Conclusão',end,'ms','CPU → espera I/O com slot retido'],['Resposta média',f(response),'ms','chegada até conclusão'],...jobs.map(j=>['R'+j.id,'slot '+j.start+'; CPU '+j.cpuStart+'–'+j.cpuEnd,j.finish+' ms','I/O independente'])]};
}
function admission({count=8,gap=0,service=10,capacity=2,mode='reject'}={}){
 num(count,'count',1,24);num(gap,'gap',0,30);num(service,'service',1,50);num(capacity,'capacity',1,12);choice(mode,'mode',['reject','defer']);
 let finish=0,lastAdmitted=0;const jobs=[],accepted=[];
 for(let i=0;i<count;i++){
  const offered=i*gap;let admitted=mode==='defer'?Math.max(offered,lastAdmitted):offered;
  const active=()=>accepted.filter(j=>j.finish>admitted);
  if(active().length>=capacity){if(mode==='reject'){jobs.push({id:i+1,offered,rejected:true});continue;}admitted=Math.min(...active().map(j=>j.finish));}
  lastAdmitted=admitted;const start=Math.max(admitted,finish);finish=start+service;
  const j={id:i+1,offered,admitted,start,finish,rejected:false,external:admitted-offered,response:finish-offered};jobs.push(j);accepted.push(j);
 }
 const rejected=count-accepted.length,external=accepted.reduce((s,j)=>s+j.external,0);
 return {jobs,accepted:accepted.length,rejected,external,end:finish,rows:[['Admitidas / rejeitadas',accepted.length+' / '+rejected,'requisições','capacidade inclui serviço e fila'],['Espera externa total',external,'req·ms','backpressure desloca espera'],...jobs.map(j=>['R'+j.id,'oferta '+j.offered,j.rejected?'rejeitada':'admissão '+j.admitted+'; fim '+j.finish,j.rejected?'sem trabalho':'resposta '+j.response+' ms'])]};
}
function timeout({count=4,service=20,deadline=15,cancel=false}={}){
 num(count,'count',1,24);num(service,'service',1,100);num(deadline,'deadline',1,200);if(typeof cancel!=='boolean')throw new TypeError('cancel booleano');
 let end=0,work=0;const jobs=[];
 for(let i=0;i<count;i++){
  const start=end,full=start+service;
  const finish=cancel?Math.max(start,Math.min(full,deadline)):full;
  const used=cancel&&start>=deadline?0:finish-start;
  const success=full<=deadline;end=finish;work+=used;jobs.push({id:i+1,start,finish,used,success,clientEnd:Math.min(full,deadline)});
 }
 const successes=jobs.filter(j=>j.success).length;
 return {jobs,end,work,successes,timeouts:count-successes,rows:[['Sucesso / timeout',successes+' / '+(count-successes),'requisições','conclusão no deadline é sucesso'],['Trabalho servidor',work,'ms','cancelamento ideal imediato'],['Servidor liberado',end,'ms','desistência não implica liberação'],...jobs.map(j=>['R'+j.id,'início '+j.start+'; fim '+j.finish,j.success?'sucesso':'timeout','cliente termina em '+j.clientEnd])]};
}
function retries({clients=4,attempts=3,failures=2,service=10,backoff=0,jitter=false}={}){
 num(clients,'clients',1,12);num(attempts,'attempts',1,5);num(failures,'failures',0,5);num(service,'service',1,50);num(backoff,'backoff',0,100);if(typeof jitter!=='boolean')throw new TypeError('jitter booleano');
 const events=[];for(let c=0;c<clients;c++){let start=0;for(let a=0;a<Math.min(attempts,failures+1);a++){const success=a>=failures;events.push({client:c+1,attempt:a+1,start,finish:start+service,success});start+=service+backoff*(2**a)+(jitter?(c+1)*(a+1):0);}}
 events.sort((a,b)=>a.start-b.start||a.client-b.client);const total=events.length,successes=events.filter(e=>e.success).length,peak=Math.max(...events.map(e=>events.filter(x=>x.start===e.start).length));
 return {events,total,successes,work:total*service,amplification:total/clients,peak,end:Math.max(...events.map(e=>e.finish)),rows:[['Tentativas / originais',total+' / '+clients,f(total/clients)+'×','inclui tentativas falhas'],['Trabalho',total*service,'ms de serviço','backoff não reduz tentativas neste modelo'],['Pico de inícios simultâneos',peak,'tentativas','inclui primeira onda'],...events.map(e=>['C'+e.client+' tentativa '+e.attempt,e.start+'–'+e.finish,e.success?'sucesso':'falha','sem fila ou contenção'])]};
}
const api={pools,admission,timeout,retries};root.PerformanceDemand=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
