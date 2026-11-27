'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const Model=require('./model.js');
test('adaptador de capítulo tem tabela específica e valida entradas',()=>{
const state={"rtt": 40, "dns": 30, "processing": 20, "bytes": 100000, "mbps": 10, "cached": false, "reuse": false, "tls": true, "status": "200"};
const rows=Model.evaluate(state);assert.ok(rows.length>=3);assert.ok(rows.every(row=>row.length===5));
assert.throws(()=>Model.evaluate({...state,rtt:0}));
});
