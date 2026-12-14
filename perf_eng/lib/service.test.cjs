const {test}=require('node:test'),a=require('node:assert/strict'),M=require('./service.js');
const close=(x,y)=>a.ok(Math.abs(x-y)<1e-9,`${x} != ${y}`);
test('Fan-out: enumeração da distribuição conjunta, correlação e fronteiras',()=>{
 for(let branches=1;branches<=8;branches++)for(const slow of [0,1,10,50,100]){
  const p=slow/100;let mean=0,within=0;
  for(let mask=0;mask<2**branches;mask++){let probability=1,max=10;for(let j=0;j<branches;j++){const isSlow=!!(mask&(1<<j));probability*=isSlow?p:1-p;max=Math.max(max,isSlow?100:10);}mean+=probability*max;if(max<=50)within+=probability;}
  const r=M.fanout({branches,slow});close(r.mean,mean);close(r.within,within);close(M.fanout({branches,slow,correlation:'shared'}).mean,10*(1-p)+100*p);
 }
 close(M.fanout().mean,40.951);close(M.fanout().tailProbability,0.3439);
 a.equal(M.fanout({slow:1,branches:1}).q95,10);a.equal(M.fanout({slow:1,branches:10}).q95,100);
 a.equal(M.fanout({budget:100}).within,1);a.equal(M.fanout({budget:9}).within,0);a.equal(M.fanout({fast:10,tail:10,budget:10}).within,1);
});
test('Aberto e fechado: mesma duração de serviço, agendas e população distintas',()=>{
 const open=M.load(),closed=M.load({mode:'closed'});a.deepEqual(open.jobs.map(j=>j.arrival),[0,5,10,15,20,25,30,35]);a.equal(open.p95,45);a.equal(open.elapsed,80);a.equal(closed.elapsed,115);a.equal(closed.p95,10);close(closed.throughput,8000/115);
 for(const service of [1,2,10,100])for(const gap of [1,5,100]){
  const r=M.load({service,gap}),c=M.load({service,gap,mode:'closed'});a.ok(c.jobs.every(j=>j.response===service));a.equal(c.elapsed,8*service+7*gap);a.equal(r.elapsed,service+7*Math.max(service,gap));
  a.ok(r.jobs.every((j,i)=>j.response===service+i*Math.max(0,service-gap)));
 }
});
// Independent integer-time simulator: complete, admit arrivals, then start queued work.
function tick({count,gap,service,workers,capacity,deadline}){
 let t=0,arrived=0,done=0;const active=[],queue=[],out=[];
 while(arrived<count||active.length||queue.length){
  for(let i=active.length-1;i>=0;i--)if(active[i].finish===t){done++;active.splice(i,1);}
  if(arrived<count&&t===arrived*gap){const j={id:arrived+1,arrival:t};arrived++;if(active.length+queue.length>=capacity){j.rejected=true;out.push(j);}else{j.rejected=false;queue.push(j);out.push(j);}}
  while(queue.length&&active.length<workers){const j=queue.shift();j.start=t;j.finish=t+service;j.response=j.finish-j.arrival;j.success=j.response<=deadline;active.push(j);}
  t++;
 }
 return out;
}
test('Admissão e SLO: referência por ticks, erros sem dupla contagem e conservação',()=>{
 for(const count of [1,5,12])for(const gap of [1,3,10])for(const service of [1,4,10])for(const workers of [1,2,3])for(const capacity of [1,3,12]){
  const args={count,gap,service,workers,capacity,deadline:8},r=M.scenario(args),expected=tick(args);
  a.deepEqual(r.jobs,expected);a.equal(r.rejected+r.timeouts+r.successes,count);a.equal(r.work,r.accepted*service);a.equal(r.error,(count-r.successes)/count);
 }
 const r=M.scenario({count:20,gap:5,service:10,workers:1,capacity:20,deadline:30});a.equal(r.p95,100);a.equal(r.successes,5);a.equal(r.timeouts,15);
 a.equal(M.scenario({count:1,service:10,deadline:10}).successes,1);
});
test('Grade de capacidade: máximo observado, margem estrita e recusas visíveis',()=>{
 a.equal(M.capacity().best,100);a.equal(M.capacity({service:4}).best,200);
 const exact=M.capacity({service:4}).trials.find(t=>t.offeredRate===250);a.equal(exact.p95,4);a.equal(exact.error,0);a.equal(exact.pass,false);a.equal(exact.margin,false);
 const capped=M.capacity({capacity:1});a.ok(capped.trials.find(t=>t.offeredRate===200).rejected>0);
 a.equal(M.capacity({service:100,target:1,maxError:100}).best,null);
});
test('Projeto: baseline fixa, intervenção isolada e troca de timeout por rejeição',()=>{
 const slow=M.design();a.equal(slow.pass,false);a.equal(slow.baseline.p95,100);a.equal(slow.baseline.error,.75);
 const fast=M.design({service:4});a.equal(fast.pass,true);a.equal(fast.candidate.successes,20);a.equal(fast.candidate.work,80);a.deepEqual(fast.baseline,slow.baseline);
 const parallel=M.design({workers:3});a.equal(parallel.pass,true);a.equal(parallel.candidate.p95,10);a.equal(parallel.candidate.work,200);
 const reject=M.design({capacity:1});a.equal(reject.candidate.rejected,10);a.equal(reject.candidate.timeouts,0);a.equal(reject.candidate.error,.5);a.equal(reject.pass,false);
});
test('Serviço: limites rejeitados e ausência de estado compartilhado',()=>{
 for(const [fn,args] of [['fanout',{fast:20,tail:10}],['fanout',{slow:101}],['fanout',{correlation:'random'}],['load',{mode:'mixed'}],['load',{count:0}],['scenario',{workers:0}],['capacity',{maxError:-1}],['design',{target:0}],['design',{capacity:1.5}]])a.throws(()=>M[fn](args));
 for(const fn of Object.keys(M)){const x=M[fn]();if(x.rows)x.rows.length=0;else x.jobs.length=0;const y=M[fn]();a.ok(y.rows?y.rows.length:y.jobs.length);}
});
