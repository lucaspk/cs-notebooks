'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('29-falhas-parciais-retry: evidência do fenômeno e alternativa',()=>{
const rows=M.evaluate({});
assert.equal(rows.at(-1)[1],'2 efeito(s)');assert.equal(M.evaluate({dedupe:true}).at(-1)[1],'1 efeito(s)');
});
