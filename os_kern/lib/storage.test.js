'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');const M=require('./storage.js');
test('permission path requires directory search and final-file permission, with octal classes',()=>{
 const identities=['owner','group','other'];
 for(let mode=0;mode<=7;mode++)for(let ix=0;ix<3;ix++)for(const op of ['read','write']){
 const digits=['0','0','0'];digits[ix]=String(mode);
 const expected=(op==='read'?[4,5,6,7]:[2,3,6,7]).includes(mode);
 assert.equal(M.permission({identity:identities[ix],op,srv:'111',data:'111',file:digits.join('')}).allowed,expected);
 }
 assert.equal(M.permission({identity:'group',op:'read',srv:'750',data:'740',file:'640'}).allowed,false);
});
test('byte enumeration independently certifies logical blocks and EOF across alignments',()=>{
 for(let size=0;size<=24;size++)for(let offset=0;offset<=26;offset++)for(let length=0;length<=8;length++)for(const block of [1,3,4,8]){
 const r=M.blocks({size,offset,length,block,links:2,unlink:true});const expected=new Set();for(let b=offset;b<offset+length&&b<size;b++)expected.add(Math.floor(b/block));assert.deepEqual(r.touched,[...expected]);assert.equal(r.after,1);assert.equal(r.allocated,Math.ceil(size/block));
 }
});
test('cache tracks full-page overwrite, hits, dirty/writeback and device-only cost',()=>{
 const hdd=M.cache({events:'R0,R0,W1,R1,F1,F1',device:'hdd'}),ssd=M.cache({events:'R0,R0,W1,R1,F1,F1',device:'ssd'});
 assert.equal(hdd.reads,1);assert.equal(hdd.writes,1);assert.deepEqual(hdd.dirty,[]);assert.equal(hdd.cost,20);assert.equal(ssd.cost,2);
 assert.equal(M.cache({events:'W2,R2',device:'hdd'}).reads,0);assert.deepEqual(M.cache({events:'W2,R2',device:'hdd'}).dirty,[2]);
});
test('IRQ releases CPU waiting while DMA keeps administration and finite latency',()=>{
 const p=M.io({service:8,copy:4,method:'poll'}),i=M.io({service:8,copy:4,method:'irq'}),d=M.io({service:8,copy:4,method:'dma'});
 assert.deepEqual([p.cpu,i.cpu,d.cpu],[14,6,3]);assert.deepEqual([p.duration,i.duration,d.duration],[14,14,11]);
 assert.equal(M.io({service:16,copy:4,method:'irq'}).cpu,i.cpu);assert.equal(M.io({service:16,copy:4,method:'dma'}).cpu,d.cpu);
});
test('energy loss discards both volatile levels; only honest flush changes recovery',()=>{
 assert.deepEqual([0,1,2,3].map(stage=>M.durable({stage}).durable),[7,7,7,9]);
 assert.deepEqual([0,1,2,3].map(stage=>M.durable({stage}).visible),[7,9,9,9]);
});
test('journal handles crash in partial checkpoint and replay idempotence',()=>{
 assert.deepEqual(M.journal({stage:1}).recovered,[7,7]);
 assert.deepEqual(M.journal({stage:2}).home,[7,7]);
 assert.deepEqual(M.journal({stage:3}).home,[9,7]);
 assert.deepEqual(M.journal({stage:4}).home,[9,9]);
 const replay=blocks=>blocks.map(()=>9);
 for(let stage=2;stage<=4;stage++){const r=M.journal({stage});assert.deepEqual(r.recovered,replay(r.home));assert.deepEqual(replay(r.recovered),r.recovered);}
});
test('CoW root publication is the boundary, not writing unreachable blocks',()=>{
 assert.deepEqual([0,1,2,3,4].map(stage=>M.cow({stage}).value),[7,7,7,9,9]);
 assert.equal(M.cow({stage:2}).root,'antiga');assert.equal(M.cow({stage:3}).root,'nova');
});
test('loader mapping uses virtual bias and rejects missing library/alignment',()=>{
 for(let base=0;base<=1024;base+=16){assert.equal(M.loader({base,library:true}).target,base+32);assert.equal(M.loader({base,library:false}).ok,false);}
 assert.throws(()=>M.loader({base:257,library:true}));
});
test('boot failures preserve completed predecessors and never start dependents',()=>{
 const stages=['firmware','bootloader','kernel','init','storage','api'];
 for(const [i,fail]of stages.entries()){const r=M.boot({fail});assert.deepEqual(r.reached,stages.slice(0,i));assert.equal(r.ready,false);}
 assert.equal(M.boot({fail:'none'}).ready,true);
});
test('storage validates tokens, ranges and octal modes',()=>{
 assert.throws(()=>M.permission({identity:'owner',srv:'999',data:'777',file:'777',op:'read'}));assert.throws(()=>M.blocks({block:0,size:1,offset:0,length:1,links:1}));assert.throws(()=>M.cache({events:'R32',device:'hdd'}));assert.throws(()=>M.journal({stage:5}));
});
