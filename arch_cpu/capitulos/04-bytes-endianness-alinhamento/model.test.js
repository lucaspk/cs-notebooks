'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('bytes: reconstrução independente, fronteiras uint32 e padding',()=>{for(const n of [0,1,255,256,65535,16909060,4294967295])for(const little of [true,false])for(let a=0;a<20;a++){const r=M.bytes(n,a,little,4),bytes=little?r.bytes:r.bytes.slice().reverse();A.equal(bytes.reduce((x,b,i)=>x+b*256**i,0),n);A.equal(r.aligned,a%4===0);A.equal((a+r.padding)%4,0);A.ok(r.padding>=0&&r.padding<4);}A.throws(()=>M.bytes(4294967296));});
