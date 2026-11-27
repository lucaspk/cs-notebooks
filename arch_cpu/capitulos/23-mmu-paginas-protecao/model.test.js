'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('MMU: traduz todos offsets e distingue presença/proteção',()=>{const table=[2,0,3,1];for(let va=0;va<16;va++){const r=M.translate(va,4,table.join(','),false,'1,1,0,1');A.equal(r.physical,table[Math.floor(va/4)]*4+va%4);A.equal(r.physical%4,va%4);}A.equal(M.translate(9,4,'2,0,3,1',true,'1,1,0,1').fault,'proteção');A.equal(M.translate(9,4,'2,0,-,1',false,'1,1,0,1').fault,'ausente');A.equal(M.translate(20,4,'2,0,3,1',false,'1,1,0,1').fault,'ausente');});
