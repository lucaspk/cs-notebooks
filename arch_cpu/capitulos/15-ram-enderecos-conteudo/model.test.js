'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('RAM: leitura não modifica entrada e escrita preserva todas outras células',()=>{const input='8,3,8,1';A.deepEqual(M.ram(input,2,7,false).memory,[8,3,8,1]);A.deepEqual(M.ram(input,2,7,true).memory,[8,3,7,1]);A.equal(M.ram(input,2,7,true).old,8);A.throws(()=>M.ram(input,4));A.throws(()=>M.ram('',0));});
