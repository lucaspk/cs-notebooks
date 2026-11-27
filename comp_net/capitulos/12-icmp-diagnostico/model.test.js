'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const Model=require('./model.js');
test('tabela do capítulo: defaults válidos e diagnóstico de entrada inválida',()=>{
const state={"ttl": 3, "route": true, "echo": true, "feedback": true, "returnPath": true};
const rows=Model.evaluate(state);
assert.ok(rows.length>=3);
assert.ok(rows.every(row=>row.length===3));
assert.throws(()=>Model.evaluate({...state,ttl:0}));
});
