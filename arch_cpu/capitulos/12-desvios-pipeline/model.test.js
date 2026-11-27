'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('desvios: erro condicionado a frequência, extremos e média fracionária',()=>{A.deepEqual(M.branches(100,.2,.5,2),{misses:10,extra:20,cycles:120,cpi:1.2});A.equal(M.branches(10,0,1,20).extra,0);A.equal(M.branches(10,1,0,20).extra,0);A.equal(M.branches(10,.5,.5,2).misses,2.5);A.throws(()=>M.branches(10,2,1,1));});
