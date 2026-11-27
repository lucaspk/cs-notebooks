'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');const Model=require('./model.js');
test('adaptador fornece tabela específica e entradas inválidas são rejeitadas',()=>{const state={"source": "10.0.0.10", "destination": "10.0.1.20", "prefix": 24, "gateway": "10.0.0.1"};const rows=Model.evaluate(state);assert.ok(rows.length>=4);assert.ok(rows.every(r=>r.length===2));assert.throws(()=>Model.evaluate({...state,destination:'999.0.0.1'}));});
