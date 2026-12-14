const {test}=require('node:test'),a=require('node:assert/strict'),M=require('./demand.js');
test('Pools: trabalho CPU conservado, teto de núcleos e sobreposição de I/O',()=>{
 a.deepEqual(M.pools().jobs.map(j=>j.finish),[40,40,80,80,120,120]);a.equal(M.pools().response,80);
 a.equal(M.pools({workers:4}).end,80);a.equal(M.pools({workers:8}).end,60);
 for(let cores=1;cores<=4;cores++)for(let workers=cores;workers<=8;workers++){
 const r=M.pools({count:24,workers,cores,io:0,cpu:7});a.equal(r.end,Math.ceil(24/cores)*7);
 for(let t=0;t<r.end;t++)a.ok(r.jobs.filter(j=>j.cpuStart<=t&&t<j.cpuEnd).length<=cores);
 a.equal(r.jobs.reduce((s,j)=>s+j.cpuEnd-j.cpuStart,0),168);
 }
});
test('Admissão: capacidade por população independente, espera externa e contagem',()=>{
 a.equal(M.admission().rejected,6);const r=M.admission({mode:'defer'});a.equal(r.external,210);a.equal(r.end,80);
 for(const mode of ['reject','defer'])for(const gap of [0,1,10,30])for(const capacity of [1,2,8]){
 const r=M.admission({mode,gap,capacity});a.equal(r.accepted+r.rejected,8);
 for(let t=0;t<=r.end;t++)a.ok(r.jobs.filter(j=>!j.rejected&&j.admitted<=t&&j.finish>t).length<=capacity);
 a.ok(r.jobs.filter(j=>!j.rejected).every(j=>j.admitted>=j.offered&&j.start>=j.admitted));
 }
});
test('Timeout: borda inclusiva, trabalho residual e cancelamento ideal',()=>{
 a.equal(M.timeout().work,80);a.equal(M.timeout({cancel:true}).work,15);
 for(let deadline=1;deadline<=100;deadline++)for(const cancel of [false,true]){
 const r=M.timeout({deadline,cancel});a.equal(r.successes,Math.min(4,Math.floor(deadline/20)));a.equal(r.work,cancel?Math.min(80,deadline):80);a.equal(r.timeouts+r.successes,4);
 }
});
test('Retries: orçamento, backoff e jitter preservam número de tentativas',()=>{
 a.equal(M.retries().total,12);a.equal(M.retries().end,30);a.equal(M.retries({backoff:10}).end,60);
 for(let attempts=1;attempts<=5;attempts++)for(let failures=0;failures<=5;failures++)for(const jitter of [false,true]){
 const r=M.retries({attempts,failures,jitter,backoff:10});a.equal(r.total,4*Math.min(attempts,failures+1));a.equal(r.successes,attempts>failures?4:0);a.equal(r.work,10*r.total);a.equal(r.peak,4);
 }
 const r=M.retries({backoff:10,jitter:true});a.deepEqual(r.events.filter(e=>e.attempt===2).map(e=>e.start),[21,22,23,24]);
});
test('Demanda: entradas inválidas e resultados independentes',()=>{
 for(const [fn,arg] of [['pools',{cores:0}],['pools',{io:-1}],['admission',{mode:'drop'}],['timeout',{cancel:1}],['retries',{attempts:0}],['retries',{jitter:'yes'}]])a.throws(()=>M[fn](arg));
 for(const fn of Object.keys(M)){const r=M[fn]();r.rows.length=0;a.ok(M[fn]().rows.length>0);}
});
