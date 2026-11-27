'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('26-wifi-meio-compartilhado: evidência do fenômeno e alternativa',()=>{
const rows=M.evaluate({});
assert.equal(M.evaluate({packets:1})[2][1],7);assert.equal(rows.at(-1)[2],27);
});
