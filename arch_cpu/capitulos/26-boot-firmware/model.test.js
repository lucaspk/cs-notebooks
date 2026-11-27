'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('boot: prefixos respeitam dependências sem prometer implementação universal',()=>{const stages=['reset','firmware','loader','kernel','services'];stages.forEach((stop,i)=>A.deepEqual(M.boot(stop).rows.map(r=>r[0]),stages.slice(0,i+1)));A.throws(()=>M.boot('application'));});
