'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');const Model=require('./model.js');
test('adaptador fornece tabela específica e entradas inválidas são rejeitadas',()=>{const state={"destination": "10.0.1.130", "specific": true, "fallback": true};const rows=Model.evaluate(state);assert.ok(rows.length>=4);assert.ok(rows.every(r=>r.length===4));assert.throws(()=>Model.evaluate({...state,destination:'999.0.0.1'}));});
