'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');const M=require('./isolation.js');
test('guest and host failure domains differ; container has no separate guest kernel',()=>{
 for(const mode of ['type1','type2']){assert.deepEqual([M.vm({mode,failure:'guest-a'}).a,M.vm({mode,failure:'guest-a'}).b],[false,true]);}
 assert.equal(M.vm({mode:'container',failure:'guest-a'}).a,true);
 for(const mode of ['type1','type2','container']){const r=M.vm({mode,failure:'host'});assert.equal(r.a,false);assert.equal(r.b,false);}
});
test('local snapshot and independent backup have different failure domains',()=>{
 for(const diskFail of [false,true])for(const backup of [false,true]){
 const r=M.capacity({cores:2,a:2,b:2,ram:8,mem:12,diskFail,backup});assert.equal(r.ratio,2);assert.equal(r.memoryDeficit,4);assert.equal(r.recovered,!diskFail||backup);
 }
});
test('PID views map identities without giving a second kernel',()=>{
 assert.deepEqual(M.namespaces({viewer:'A',shared:false}).pids,[1,2]);assert.deepEqual(M.namespaces({viewer:'B',shared:false}).pids,[1]);
 for(const viewer of ['host','A','B'])assert.deepEqual(M.namespaces({viewer,shared:true}).pids,[101,102,201]);
});
test('periodic CPU budget agrees with independent tick consumption under hierarchy',()=>{
 for(const parent of [10,30,60,100])for(const child of [15,40,80,100])for(const work of [1,30,90,101,200]){
 let remaining=work,t=0,budget=0;while(remaining){if(t%100===0)budget=Math.min(parent,child);if(budget){budget--;remaining--;}t++;}
 const r=M.cgroup({parent,child,work,limit:8,memory:9});assert.equal(r.elapsed,t);assert.equal(r.quota,Math.min(parent,child));assert.equal(r.oom,true);
 }
});
test('least privilege is conjunction, no grant bypasses a separate denial',()=>{
 for(const op of ['read','raw','mount'])for(const root of [false,true])for(const cap of [false,true])for(const filter of [false,true])for(const resource of [false,true]){
 const r=M.security({op,root,cap,filter,resource});assert.equal(r.allowed,(op==='read'||cap)&&filter&&resource);
 }
});
test('isolation rejects invalid domains and impossible capacities',()=>{
 assert.throws(()=>M.vm({mode:'vm',failure:'host'}));assert.throws(()=>M.cgroup({parent:0,child:40,work:1,limit:1,memory:0}));assert.throws(()=>M.namespaces({viewer:'C'}));
});
