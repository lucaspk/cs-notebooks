'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const Model=require('./model.js');
test('tabela do capítulo: defaults válidos e diagnóstico de entrada inválida',()=>{
const state={"loss": "none", "retry": false, "listening": true, "close": false, "visible": 16};
const rows=Model.evaluate(state);
assert.ok(rows.length>=3);
assert.ok(rows.every(row=>row.length===4));
assert.throws(()=>Model.evaluate({...state,loss:'invalid'}));
});
