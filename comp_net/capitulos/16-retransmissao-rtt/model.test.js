'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const Model=require('./model.js');
test('adaptador de capítulo tem tabela específica e valida entradas',()=>{
const state={"samples": "100 120 80", "actual": 1500, "lost": false};
const rows=Model.evaluate(state);assert.ok(rows.length>=3);assert.ok(rows.every(row=>row.length===5));
assert.throws(()=>Model.evaluate({...state,actual:0}));
});
