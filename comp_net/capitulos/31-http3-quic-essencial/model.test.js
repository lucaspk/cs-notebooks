'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('31-http3-quic-essencial: evidência do fenômeno e alternativa',()=>{
const rows=M.evaluate({});
assert.equal(rows[1][2],120);assert.equal(rows[2][2],42);assert.equal(M.evaluate({blocked:true})[2][2],'Indisponível');
});
