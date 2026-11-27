'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');const Model=require('./model.js');
test('adaptador fornece tabela específica e entradas inválidas são rejeitadas',()=>{const state={"ttl": 3, "linkUp": true, "route": true, "visible": 5};const rows=Model.evaluate(state);assert.ok(rows.length>=4);assert.ok(rows.every(r=>r.length===5));assert.throws(()=>Model.evaluate({...state,ttl:0}));});
