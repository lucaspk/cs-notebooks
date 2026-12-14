const {test}=require('node:test'),assert=require('node:assert/strict'),Q=require('./queues.js');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
// Independent discrete-time single-server simulation, not the max recurrence.
function ticks(arrivals,services){let active=-1,remaining=0;const ready=[],jobs=arrivals.map((arrival,i)=>({arrival,service:services[i]}));for(let t=0;jobs.some(j=>j.finish===undefined);t++){
 for(let i=0;i<arrivals.length;i++)if(arrivals[i]===t)ready.push(i);
 if(active<0&&ready.length){active=ready.shift();remaining=services[active];jobs[active].start=t;}
 if(active>=0&&--remaining===0){jobs[active].finish=t+1;active=-1;}
}return jobs;}
test('FCFS: comparação com simulação por ticks e conservação',()=>{
 for(let count=1;count<=10;count++)for(const gap of [0,5,10,15,20,40])for(const service of [1,8,15,40]){
  const r=Q.queue({count,gap,service}),ref=ticks(r.jobs.map(j=>j.arrival),Array(count).fill(service));
  r.jobs.forEach((j,i)=>{assert.equal(j.start,ref[i].start);assert.equal(j.finish,ref[i].finish);assert.equal(j.wait+j.service,j.response);if(i)assert.ok(j.start>=r.jobs[i-1].finish);});
  assert.equal(r.busy,count*service);assert.ok(r.end>=r.busy);
 }
 const r=Q.queue();assert.deepEqual(r.jobs.map(j=>j.wait),[0,5,10,15,20]);assert.equal(r.wait,10);assert.equal(r.response,25);assert.equal(r.end,75);
 assert.equal(Q.queue({gap:15}).wait,0);assert.equal(Q.queue({gap:0}).wait,30);
});
test('Little: integral por ticks vs retângulos; bordas e lote drenado',()=>{
 for(const count of [1,5,10])for(const gap of [0,10,20])for(const service of [1,15])for(const window of [1,10,30,40,75,100,1000]){
  const r=Q.little({count,gap,service,window});let area=0;
  for(let t=0;t<window;t++)area+=r.jobs.filter(j=>j.arrival<=t&&t<j.finish).length;
  assert.equal(r.area,area);assert.equal(r.segments.reduce((s,x)=>s+x.population*(x.end-x.start),0),area);
  const ended=r.jobs.filter(j=>j.finish<=window),sum=ended.reduce((s,j)=>s+j.response,0),partial=r.jobs.filter(j=>j.arrival<window&&j.finish>window).reduce((s,j)=>s+window-j.arrival,0);
  assert.equal(area,sum+partial);
  if(r.done===count){close(r.n,r.product);assert.equal(r.pending,0);}else if(r.done===0){assert.equal(r.response,null);assert.equal(r.product,null);}
 }
 const full=Q.little();assert.equal(full.area,125);close(full.n,5/3);assert.equal(full.response,25);
 const cut=Q.little({window:40});assert.equal(cut.area,65);assert.equal(cut.n,1.625);assert.equal(cut.product,.875);assert.equal(cut.pending,2);
 const boundary=Q.little({window:30});assert.equal(boundary.area,45);assert.equal(boundary.done,2);
});
test('variabilidade: trabalho igual, agenda independente, rajada e ordem',()=>{
 for(const count of [2,6,20])for(const gap of [1,10,40])for(const service of [1,8,40])for(const spread of [0,service-1])for(const arrival of ['regular','burst'])for(const placement of ['early','late']){
  const r=Q.variability({count,gap,service,spread,arrival,placement}),ref=ticks(r.jobs.map(j=>j.arrival),r.jobs.map(j=>j.service));
  assert.equal(r.jobs.reduce((s,j)=>s+j.service,0),count*service);assert.equal(r.meanService,service);
  r.jobs.forEach((j,i)=>assert.equal(j.finish,ref[i].finish));assert.equal(r.offeredRate,1000/gap);
 }
 assert.equal(Q.variability().wait,0);assert.equal(Q.variability({arrival:'burst'}).wait,4);assert.equal(Q.variability({spread:6}).wait,2);close(Q.variability({spread:6,placement:'late'}).wait,4/3);assert.equal(Q.variability({arrival:'burst',gap:20}).wait,4);
});
test('rejeitar agendas inválidas e não alterar resultados/entradas',()=>{
 for(const [arrivals,services]of [[[],[]],[[1,0],[2,2]],[[0],[0]],[[0],[1,2]],[[NaN],[1]]])assert.throws(()=>Q.schedule(arrivals,services));
 for(const fn of [Q.queue,Q.little])for(const state of [{count:0},{gap:-1},{service:0}])assert.throws(()=>fn(state));
 assert.throws(()=>Q.little({window:0}));for(const state of [{count:3},{spread:8},{placement:'other'},{arrival:'random'}])assert.throws(()=>Q.variability(state));
 const arrivals=[0,0,3],services=[2,1,1],copy=JSON.stringify([arrivals,services]);Q.schedule(arrivals,services);assert.equal(JSON.stringify([arrivals,services]),copy);
 for(const fn of [Q.queue,Q.little,Q.variability]){const before=JSON.stringify(fn()),r=fn();r.jobs[0].finish=999;r.rows[0][0]='bad';assert.equal(JSON.stringify(fn()),before);}
});
