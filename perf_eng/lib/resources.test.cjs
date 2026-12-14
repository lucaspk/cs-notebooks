const {test}=require('node:test'),a=require('node:assert/strict'),M=require('./resources.js');
test('Cache: soma por acesso, miss frio e overhead',()=>{
 a.equal(M.cache().total,46);a.equal(M.cache().hits,4);a.equal(M.cache({sequence:'A,B'}).total,42);a.equal(M.cache({enabled:false}).total,120);
 for(const sequence of ['A','A,A,A','A,B,C','A,B,A,C,A'])for(const lookup of [0,1,20]){
 const keys=sequence.split(','),unique=new Set(keys).size,r=M.cache({sequence,lookup});a.equal(r.hits,keys.length-unique);a.equal(r.total,keys.length*lookup+unique*20);
 }
});
test('LRU e FIFO: referência por relógio de último acesso/inserção',()=>{
 for(let mask=0;mask<729;mask++){let x=mask;const keys=Array.from({length:6},()=>{const k='ABC'[x%3];x=Math.floor(x/3);return k;});
 for(const policy of ['lru','fifo'])for(const capacity of [1,2,3]){
 const state=new Map(),hits=[];keys.forEach((k,t)=>{const hit=state.has(k);hits.push(hit);if(!hit&&state.size===capacity){let victim=[...state].sort((a,b)=>a[1]-b[1])[0][0];state.delete(victim);}if(!hit||policy==='lru')state.set(k,t);});
 const r=M.locality({sequence:keys.join(','),policy,capacity});a.deepEqual(r.jobs.map(j=>j.hit),hits);a.ok(r.jobs.every(j=>j.entries.length<=capacity&&new Set(j.entries).size===j.entries.length));
 }}
 a.equal(M.locality({sequence:'A,B,A,C,A'}).hits,2);a.equal(M.locality({sequence:'A,B,A,C,A',policy:'fifo'}).hits,1);
});
test('Batching: último lote, bytes conservados e custo fixo zero',()=>{
 a.equal(M.batching().total,41);a.equal(M.batching().baseline,121);
 for(let count=1;count<=30;count++)for(let batch=1;batch<=30;batch++){
 const r=M.batching({count,batch});let remaining=count,trips=1;while(remaining>0){remaining-=batch;trips++;}a.equal(r.trips,trips);a.equal(r.payload,(count+1)*2);a.equal(M.batching({count,batch,fixed:0}).total,count+1);
 }
});
test('Banco: soma triangular das esperas e trabalho preservado',()=>{
 a.equal(M.database().response,50);a.equal(M.database({plan:'index'}).response,12.5);
 for(let count=1;count<=24;count++)for(const lock of [false,true]){const r=M.database({count,lock});a.equal(r.wait,lock?20*(count-1)/2:0);a.equal(r.work,count*20);}
 a.ok(M.database({plan:'index',index:30}).response>M.database().response);
});
test('Heap: fronteira, coleta inútil e contabilidade por objetos vivos/mortos',()=>{
 let r=M.memory();a.equal(r.collections,1);a.equal(r.used,8);a.equal(r.allocated,24);
 r=M.memory({retained:4});a.equal(r.completed,4);a.equal(r.oom,true);a.equal(r.live,16);a.equal(r.collections,1);
 r=M.memory({retained:2});a.equal(r.collections,1);a.equal(r.used,16);a.equal(r.live,12);
 for(const allocation of [1,4,8])for(let retained=0;retained<=allocation;retained++)for(const heap of [4,8,16,24]){
 const r=M.memory({allocation,retained,heap});let objects=[],completed=0,collections=0;
 for(let i=0;i<6;i++){const size=()=>objects.reduce((s,o)=>s+o.size,0);if(size()+allocation>heap){collections++;objects=objects.filter(o=>o.live);}if(size()+allocation>heap)break;objects.push({size:retained,live:true},{size:allocation-retained,live:false});completed++;}
 a.equal(r.completed,completed);a.equal(r.collections,collections);a.equal(r.used,objects.reduce((s,o)=>s+o.size,0));a.equal(r.live,completed*retained);
 }
});
test('I/O: simulação independente por ticks, teto de banda e profundidade',()=>{
 a.equal(M.io().end,88);a.equal(M.io({depth:8}).end,18);
 for(const count of [1,4,8])for(const depth of [1,2,8])for(const latency of [0,2,10]){
 const r=M.io({count,depth,latency,size:4,bandwidth:4});let done=0,issued=0,t=0,queue=[];
 while(done<count){while(issued<count&&queue.length<depth){queue.push({ready:t+latency});issued++;}if(queue.length&&queue[0].ready<=t){queue.shift();done++;}t++;}
 a.equal(r.end,t);a.ok(r.throughput<=4);a.equal(r.volume,4*count);
 }
});
test('Recursos: validação, entradas limitadas e cópias independentes',()=>{
 for(const [fn,arg] of [['cache',{sequence:''}],['cache',{sequence:'A,,B'}],['cache',{enabled:1}],['locality',{policy:'random'}],['locality',{capacity:0}],['batching',{batch:0}],['database',{lock:1}],['memory',{retained:5,allocation:4}],['io',{bandwidth:0}]])a.throws(()=>M[fn](arg));
 for(const fn of Object.keys(M)){const r=M[fn]();r.rows.length=0;a.ok(M[fn]().rows.length);}
});
