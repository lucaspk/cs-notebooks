'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const Model=require('./model.js');
test('adaptador de capítulo tem tabela específica e valida entradas',()=>{
const state={"capacity": 6, "threshold": 8, "rounds": 10};
const rows=Model.evaluate(state);assert.ok(rows.length>=3);assert.ok(rows.every(row=>row.length===7));
assert.throws(()=>Model.evaluate({...state,threshold:1}));
});
