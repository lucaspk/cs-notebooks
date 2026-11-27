'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('HDD: meia volta, distância e invariante de custo por pedido',()=>{const r=M.hdd('0,10,1',0,.1,7200,.1);A.equal(r.rotation,25/6);A.ok(Math.abs(r.total-(1.9+3*(25/6+.1)))<1e-10);A.equal(M.hdd('0',0,0,6000,.5).total,5.5);A.ok(M.hdd('0,10,1,10').total>M.hdd('0,1,2,3').total);});
