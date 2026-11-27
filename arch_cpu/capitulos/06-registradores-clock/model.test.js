'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('registrador: enable mantém histórico e entradas não alteram estado sem borda capturada',()=>{A.equal(M.register('7:1;9:0;3:1').q,3);A.deepEqual(M.register('8:0;2:1;9:0',5).rows.map(r=>r[2]),['5 → 5','5 → 2','2 → 2']);A.equal(M.register('',17).q,17);A.throws(()=>M.register('256:1'));});
