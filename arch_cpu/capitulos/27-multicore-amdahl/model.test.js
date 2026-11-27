'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('Amdahl: extremos, monotonicidade e teto para trabalho fixo',()=>{for(let n=1;n<=64;n++){A.equal(M.amdahl(0,n).speedup,1);A.ok(Math.abs(M.amdahl(1,n).speedup-n)<1e-10);A.ok(M.amdahl(.8,n).speedup<=5);if(n>1)A.ok(M.amdahl(.8,n).speedup>=M.amdahl(.8,n-1).speedup);}A.equal(M.amdahl(.8,4).speedup,2.5);A.equal(M.amdahl(1,4).ceiling,Infinity);});
