(function(root){
'use strict';
function integer(x,min,max,name){if(!Number.isInteger(x)||x<min||x>max)throw new Error(name+': inteiro entre '+min+' e '+max);}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length,fmt=x=>Number(x.toFixed(3));
function schedule(arrivals,services){
 if(!Array.isArray(arrivals)||!Array.isArray(services)||!arrivals.length||arrivals.length!==services.length||arrivals.length>100)throw new Error('Sequências incompatíveis');
 let end=0;
 return arrivals.map((arrival,i)=>{integer(arrival,0,100000,'chegada');integer(services[i],1,10000,'serviço');if(i&&arrival<arrivals[i-1])throw new Error('Chegadas fora de ordem');const start=Math.max(arrival,end),finish=start+services[i];end=finish;return {id:i+1,arrival,service:services[i],start,finish,wait:start-arrival,response:finish-arrival};});
}
function queue({count=5,gap=10,service=15}={}){
 integer(count,1,20,'requisições');integer(gap,0,40,'intervalo');integer(service,1,40,'serviço');
 const jobs=schedule(Array.from({length:count},(_,i)=>i*gap),Array(count).fill(service)),wait=mean(jobs.map(j=>j.wait)),response=mean(jobs.map(j=>j.response)),end=jobs.at(-1).finish,busy=count*service;
 return {jobs,wait,response,end,busy,rows:[...jobs.map(j=>['R'+j.id,'chega '+j.arrival+'; inicia '+j.start+'; fim '+j.finish+' ms','espera '+j.wait+' ms','resposta '+j.response+' ms']),['Médias',fmt(wait)+' ms de espera',fmt(response)+' ms de resposta','resposta = espera + serviço'],['Janela completa',end+' ms',busy+' ms ocupado',fmt(busy/end*100)+'% ocupado (lote finito)']]};
}
function little({count=5,gap=10,service=15,window=75}={}){
 integer(window,1,1000,'janela');const {jobs}=queue({count,gap,service});
 // Exact integral of N(t): each job contributes its overlap with [0,T].
 const area=jobs.reduce((s,j)=>s+Math.max(0,Math.min(j.finish,window)-j.arrival),0),done=jobs.filter(j=>j.finish<=window),response=done.length?mean(done.map(j=>j.response)):null,x=done.length/window,n=area/window,product=response===null?null:x*response;
 const times=[...new Set([0,window,...jobs.flatMap(j=>[j.arrival,j.finish]).filter(t=>t>0&&t<window)])].sort((a,b)=>a-b),segments=times.slice(0,-1).map((start,i)=>({start,end:times[i+1],population:jobs.filter(j=>j.arrival<=start&&j.finish>start).length}));
 return {jobs,segments,area,n,x,response,product,done:done.length,pending:jobs.filter(j=>j.arrival<window&&j.finish>window).length,rows:[...segments.map(s=>['['+s.start+', '+s.end+') ms',s.population+' no sistema',(s.end-s.start)*s.population+' req·ms','inclui fila + serviço']),['Área / T',area+' req·ms / '+window+' ms',fmt(n)+' requisições médias','N̄ pela integral'],['Concluídas / T',done.length+' / '+window+' ms',fmt(x*1000)+' req/s','X usa conclusões até T'],['Resposta das concluídas',response===null?'sem amostras':fmt(response)+' ms',product===null?'X·R indefinido':'X·R = '+fmt(product),'comparar com N̄; trabalho pendente causa borda']]};
}
function variability({count=6,gap=10,service=8,arrival='regular',spread=0,placement='early'}={}){
 integer(count,2,20,'requisições');if(count%2)throw new Error('Use quantidade par');integer(gap,1,40,'intervalo');integer(service,1,40,'serviço');integer(spread,0,service-1,'amplitude');if(!['regular','burst'].includes(arrival)||!['early','late'].includes(placement))throw new Error('Padrão inválido');
 const arrivals=Array.from({length:count},(_,i)=>arrival==='regular'?i*gap:Math.floor(i/2)*2*gap),services=Array.from({length:count},(_,i)=>service+(i%2===(placement==='early'?0:1)?spread:-spread)),baseline=schedule(Array.from({length:count},(_,i)=>i*gap),Array(count).fill(service)),jobs=schedule(arrivals,services),wait=mean(jobs.map(j=>j.wait)),baselineWait=mean(baseline.map(j=>j.wait)),response=mean(jobs.map(j=>j.response));
 return {jobs,baseline,wait,baselineWait,response,offeredRate:1000/gap,meanService:mean(services),rows:[...jobs.map(j=>['R'+j.id,'chega '+j.arrival+'; serviço '+j.service+' ms','início '+j.start+'; fim '+j.finish+' ms','espera '+j.wait+' ms']),['Comparação',fmt(baselineWait)+' → '+fmt(wait)+' ms de espera','baseline regular, serviço fixo','mesma quantidade e trabalho total'],['Média de serviço',fmt(mean(services))+' ms',fmt(response)+' ms de resposta','pares: s+d, s−d'],['Taxa nominal',fmt(1000/gap)+' req/s','rajadas: pares a cada 2g','não é taxa de conclusão do lote finito']]};
}
const api={schedule,queue,little,variability};root.PerformanceQueues=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
