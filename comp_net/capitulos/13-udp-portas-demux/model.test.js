'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const Model=require('./model.js');
test('tabela do capítulo: defaults válidos e diagnóstico de entrada inválida',()=>{
const state={"destination": "192.0.2.20", "port": 9000, "order": "normal", "lost": 0};
const rows=Model.evaluate(state);
assert.ok(rows.length>=3);
assert.ok(rows.every(row=>row.length===4));
assert.throws(()=>Model.evaluate({...state,port:0}));
});
