'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('hierarquia: agrupar só economiza latências e dobrar banda só transferência',()=>{const a=M.hierarchy(4096,100,16,1),b=M.hierarchy(4096,100,16,64);A.equal(a.total,356);A.equal(b.total-a.total,63*100);A.equal(M.hierarchy(4096,100,32,1).total,228);A.equal(M.hierarchy(0,0,1,0).total,0);});
