'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('SIMD: todos comprimentos0..64 e lanes1..16 preservam cada elemento e tratam cauda',()=>{for(let n=0;n<=64;n++)for(let l=1;l<=16;l++){const a=Array.from({length:n},(_,i)=>i-20),r=M.simd(a.join(','),l,7);A.deepEqual(r.values,a.map(v=>v+7));A.equal(r.groups,Math.ceil(n/l));A.equal(r.tail,n%l);A.equal(r.rows.length,r.groups);}});
