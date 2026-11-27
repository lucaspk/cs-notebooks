'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('28-cdn-cache-proximidade: evidência do fenômeno e alternativa',()=>{
const rows=M.evaluate({});
assert.equal(rows[0][3],290);assert.match(rows[2][1],/304/);assert.equal(M.evaluate({change:true})[2][2],'v2');
});
