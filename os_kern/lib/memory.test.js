'use strict';
const { test }=require('node:test');const assert=require('node:assert/strict');const M=require('./memory.js');
test('contiguity counterexample and first/best fit divergence',()=>{
 assert.deepEqual(M.allocation({holes:'8,4,12',requests:'4,8,6',policy:'first'}).accepted,[true,true,false]);
 assert.deepEqual(M.allocation({holes:'8,4,12',requests:'4,8,6',policy:'best'}).holes,[0,0,6]);
 assert.deepEqual(M.allocation({holes:'4,4,4',requests:'10',policy:'first'}).accepted,[false]);
});
test('allocation conserves free+accepted sizes for exhaustive short requests',()=>{
 for(const policy of ['first','best'])for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)for(let x=1;x<=8;x++){
 const r=M.allocation({holes:`${a},${b}`,requests:`${x},3`,policy});const used=(r.accepted[0]?x:0)+(r.accepted[1]?3:0);
 assert.equal(r.holes.reduce((a,b)=>a+b,0)+used,a+b);assert.ok(r.holes.every(x=>x>=0));
 }
});
test('paging separates address spaces, invalid regions, residency and read-only shared frame',()=>{
 assert.equal(M.paging({process:'A',size:16,address:3,op:'read'}).physical,35);
 assert.equal(M.paging({process:'B',size:16,address:3,op:'read'}).physical,83);
 assert.match(M.paging({process:'A',size:16,address:19,op:'read'}).result,/falta de página/);
 assert.match(M.paging({process:'A',size:16,address:19,op:'write'}).result,/permissão/);
 assert.match(M.paging({process:'A',size:16,address:64,op:'read'}).result,/fora/);
 for(const process of ['A','B'])assert.equal(M.paging({process,size:16,address:35,op:'read'}).physical,67);
});
test('LRU traces match independent recency list and monotonic faults in 21845 short traces',()=>{
 function reference(refs,capacity){let faults=0;const recent=[];for(const p of refs){const at=recent.indexOf(p);if(at<0)faults++;else recent.splice(at,1);recent.push(p);if(recent.length>capacity)recent.shift();}return faults;}
 let checked=0;
 for(let len=0;len<=7;len++){const total=4**len;for(let mask=0;mask<total;mask++){let n=mask;const refs=Array.from({length:len},()=>{const v=n%4;n=Math.floor(n/4);return v;});let previous=Infinity;for(let cap=1;cap<=4;cap++){const r=M.replacement({refs:refs.join(','),capacity:cap,policy:'lru'});assert.equal(r.faults,reference(refs,cap));assert.ok(r.faults<=previous);assert.equal(r.faults+r.hits,len);assert.ok(new Set(r.frames).size===r.frames.length);previous=r.faults;}checked++;}}
 assert.equal(checked,21845);
});
test('FIFO Belady and recency counterexample are explicit',()=>{
 const refs='1,2,3,4,1,2,5,1,2,3,4,5';assert.equal(M.replacement({refs,capacity:3,policy:'fifo'}).faults,9);assert.equal(M.replacement({refs,capacity:4,policy:'fifo'}).faults,10);
 assert.deepEqual(M.replacement({refs:'1,2,1,3',capacity:2,policy:'fifo'}).frames,[2,3]);
 assert.ok(M.replacement({refs:'1,2,1,3',capacity:2,policy:'lru'}).frames.includes(1));
});
test('pressure conserves excess and clean pages need no swap across capacity grid',()=>{
 for(let ram=1;ram<=8;ram++)for(let anon=0;anon<=8;anon++)for(let clean=0;clean<=8;clean++)for(let swap=0;swap<=4;swap++){
 const r=M.pressure({ram,anon,clean,swap});assert.equal(r.discard+r.swapped+r.unmet,Math.max(0,anon+clean-ram));assert.ok(r.discard<=clean);assert.ok(r.swapped<=swap);assert.equal(r.unmet,Math.max(0,anon-ram-swap));
 }
 assert.equal(M.pressure({ram:4,anon:5,clean:2,swap:0}).unmet,1);
});
test('memory domain rejects out-of-contract cases',()=>{
 assert.throws(()=>M.allocation({holes:'8',requests:'2',policy:'unknown'}));assert.throws(()=>M.replacement({refs:'32',capacity:2,policy:'fifo'}));assert.throws(()=>M.paging({process:'C',size:16,address:0,op:'read'}));assert.throws(()=>M.pressure({ram:0,anon:0,clean:0,swap:0}));
});
