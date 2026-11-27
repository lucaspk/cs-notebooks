'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('barramento: soma de payloads e overhead por pedido',()=>{A.equal(M.bus('64,64',16,2).total,12);A.equal(M.bus('128',16,2).total,10);A.equal(M.bus('32,32,32',16,2).total,12);A.equal(M.bus('',16,2).total,0);A.throws(()=>M.bus('0',16,2));});
