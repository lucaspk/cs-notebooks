(function(root){
'use strict';
const n=(v,k,lo,hi)=>{if(!Number.isInteger(v)||v<lo||v>hi)throw new RangeError(k+': inteiro entre '+lo+' e '+hi);return v;};
const pick=(v,k,a)=>{if(!a.includes(v))throw new RangeError(k+': '+a.join(', '));return v;};
const f=x=>x===null?'sem amostra':Number(x.toFixed(3));
const percentile=(a,p)=>a.length?[...a].sort((x,y)=>x-y)[Math.ceil(a.length*p/100)-1]:null;
function fanout({branches=4,slow=10,fast=10,tail=100,correlation='independent',budget=50}={}){
 n(branches,'branches',1,20);n(slow,'slow',0,100);n(fast,'fast',1,100);n(tail,'tail',1,300);n(budget,'budget',1,300);pick(correlation,'correlation',['independent','shared']);if(tail<fast)throw new RangeError('tail deve ser maior ou igual a fast');
 const p=slow/100,allFast=correlation==='independent'?(1-p)**branches:1-p,tailProbability=1-allFast;
 const mean=fast*allFast+tail*tailProbability,within=budget>=tail?1:budget>=fast?allFast:0;
 const q95=allFast>=0.95?fast:tail;
 return {allFast,tailProbability,mean,within,q95,rows:[['Fan-out',branches,'ramos paralelos','aguarda todos; resposta = máximo'],['Probabilidade de ramo lento',slow+'%','por ramo','marginais iguais nos dois modos'],['Probabilidade de algum ramo no estado lento',f(tailProbability*100)+'%','probabilidade','se fast=tail valores coincidem'],['Resposta média / P95',f(mean)+' / '+q95,'ms','distribuição teórica de dois pontos'],['Dentro do orçamento',f(within*100)+'%','requisições','limite inclusivo; sem overhead']]};
}
function load({count=8,gap=5,service=10,mode='open'}={}){
 n(count,'count',1,40);n(gap,'gap',1,100);n(service,'service',1,100);pick(mode,'mode',['open','closed']);
 let end=0;const jobs=[];
 for(let i=0;i<count;i++){const intended=i*gap,arrival=mode==='open'?intended:i===0?0:end+gap,start=Math.max(arrival,end);end=start+service;jobs.push({id:i+1,intended,arrival,start,finish:end,response:end-arrival,fromSchedule:end-intended});}
 const responses=jobs.map(j=>j.response),p95=percentile(responses,95),elapsed=end,throughput=count*1000/elapsed;
 return {jobs,p95,elapsed,throughput,mean:responses.reduce((s,x)=>s+x,0)/count,rows:[['Conclusões / duração',count+' / '+elapsed,'requisições / ms','lote inteiro, incluindo drenagem'],['P95 observado',p95,'ms','desde chegada efetiva'],['Vazão do lote',f(throughput),'req/s','não é capacidade estacionária'],...jobs.map(j=>['R'+j.id,'ideal '+j.intended+'; chegada '+j.arrival,j.finish+' ms fim','resposta '+j.response+'; desde ideal '+j.fromSchedule])]};
}
// Finite open workload. Every offered request is counted, including rejection and deadline failure.
function scenario({count=20,gap=10,service=8,workers=1,capacity=20,deadline=30}={}){
 n(count,'count',1,100);n(gap,'gap',1,100);n(service,'service',1,100);n(workers,'workers',1,8);n(capacity,'capacity',1,100);n(deadline,'deadline',1,500);
 const slots=Array(workers).fill(0),jobs=[];let rejected=0;
 for(let i=0;i<count;i++){
  const arrival=i*gap,active=jobs.filter(j=>!j.rejected&&j.finish>arrival).length;
  if(active>=capacity){rejected++;jobs.push({id:i+1,arrival,rejected:true});continue;}
  const w=slots.indexOf(Math.min(...slots)),start=Math.max(arrival,slots[w]),finish=start+service;slots[w]=finish;jobs.push({id:i+1,arrival,start,finish,response:finish-arrival,rejected:false,success:finish-arrival<=deadline});
 }
 const accepted=jobs.filter(j=>!j.rejected),responses=accepted.map(j=>j.response),successes=accepted.filter(j=>j.success).length,timeouts=accepted.length-successes,error=(rejected+timeouts)/count,end=Math.max(...slots),p95=percentile(responses,95),growth=accepted.length?accepted.at(-1).response-accepted[0].response:0;
 return {jobs,rejected,timeouts,successes,accepted:accepted.length,error,p95,end,growth,offeredRate:1000/gap,idealCapacity:workers*1000/service,work:accepted.length*service,goodput:end?successes*1000/end:0};
}
function capacity({service=8,workers=1,capacity=100,deadline=30,target=20,maxError=5}={}){
 n(target,'target',1,500);n(maxError,'maxError',0,100);
 const trials=[20,10,5,4,2,1].map(gap=>{
  const r=scenario({count:100,gap,service,workers,capacity,deadline});
  // Strict offered-load margin is a necessary guard, not a proof of stochastic stability.
  const margin=r.offeredRate<r.idealCapacity,pass=margin&&r.p95!==null&&r.p95<=target&&100*r.error<=maxError;
  return {...r,gap,margin,pass};
 });
 const passed=trials.filter(t=>t.pass),best=passed.length?Math.max(...passed.map(t=>t.offeredRate)):null;
 return {trials,best,rows:[['Maior taxa aprovada na grade',f(best),'req/s','somente seis taxas e lote de100'],...trials.map(t=>[t.offeredRate+' req/s','P95 '+f(t.p95)+' ms; erros '+f(t.error*100)+'%',t.pass?'aprova':'reprova','folga '+(t.margin?'sim':'não')+'; recusas '+t.rejected+'; timeouts '+t.timeouts])]};
}
function design({count=20,gap=5,service=10,workers=1,capacity=20,deadline=30,target=20,maxError=5}={}){
 n(target,'target',1,500);n(maxError,'maxError',0,100);
 const baseline=scenario({count,gap,service:10,workers:1,capacity:count,deadline}),candidate=scenario({count,gap,service,workers,capacity,deadline});
 const assess=r=>r.p95!==null&&r.p95<=target&&r.error*100<=maxError&&r.offeredRate<r.idealCapacity;
 const pass=assess(candidate);
 const rows=[['Contrato','mesma carga e resultado','hipótese, não verificação de dados','deadline inclui fila; timeout mantém trabalho'],...[[baseline,'Baseline'],[candidate,'Candidato']].map(([r,label])=>[label,'P95 '+f(r.p95)+'; erros '+f(r.error*100)+'%',r.successes+'/'+count+' sucessos','trabalho '+r.work+' ms; goodput '+f(r.goodput)+' req/s']),['Decisão sob critérios',pass?'aprova':'reprova','P95 ≤ '+target+' ms; erros ≤ '+maxError+'%','exige taxa oferecida < teto ideal'],...candidate.jobs.map(j=>['R'+j.id,j.arrival+' ms chegada',j.rejected?'rejeitada':j.response+' ms resposta',j.rejected?'sem serviço':j.success?'sucesso':'timeout; servidor continua'])];
 return {baseline,candidate,pass,rows};
}
const api={fanout,load,scenario,capacity,design};root.PerformanceService=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
