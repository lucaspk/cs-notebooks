'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('CPI e GHz: análise dimensional e comparação que menos instruções perde',()=>{A.equal(M.performance(1000,2,2).ns,1000);A.equal(M.performance(1200,1.5,3).ns,600);A.ok(M.performance(800,3,2).ns>M.performance(1000,2,2).ns);A.throws(()=>M.performance(10,0,2));});
