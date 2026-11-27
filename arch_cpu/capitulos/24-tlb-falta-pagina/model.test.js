'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('TLB: miss não é fault, falta repetida não se atende sozinha',()=>{A.equal(M.tlb('0,1,0',1,'0,1').faults,0);A.equal(M.tlb('0,1,0',1,'0,1').walks,3);A.equal(M.tlb('0,1,0',2,'0,1').hits,1);let r=M.tlb('0,1,0,2,0',2,'0,1');A.equal(r.hits,2);A.equal(r.walks,3);A.equal(r.faults,1);r=M.tlb('2,2,2',2,'0,1');A.equal(r.faults,3);A.equal(r.hits,0);});
