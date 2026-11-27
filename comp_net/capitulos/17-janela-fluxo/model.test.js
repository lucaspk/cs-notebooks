'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const Model=require('./model.js');
test('adaptador de capítulo tem tabela específica e valida entradas',()=>{
const state={"capacity": 8, "read": 2, "total": 24, "rounds": 8};
const rows=Model.evaluate(state);assert.ok(rows.length>=3);assert.ok(rows.every(row=>row.length===7));
assert.throws(()=>Model.evaluate({...state,capacity:-1}));
});
