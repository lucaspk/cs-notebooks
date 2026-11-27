'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const Model=require('./model.js');
test('adaptador de capítulo tem tabela específica e valida entradas',()=>{
const state={"times": "0 20 60 61", "ttl": 60, "negative": 30, "initial": "answer", "change": false, "recursiveDown": false};
const rows=Model.evaluate(state);assert.ok(rows.length>=3);assert.ok(rows.every(row=>row.length===4));
assert.throws(()=>Model.evaluate({...state,ttl:-1}));
});
