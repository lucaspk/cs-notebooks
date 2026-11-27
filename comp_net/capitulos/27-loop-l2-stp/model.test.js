'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('27-loop-l2-stp: evidência do fenômeno e alternativa',()=>{
const rows=M.evaluate({});
assert.match(rows.at(-1)[2],/encerrado/);assert.match(M.evaluate({stp:false}).at(-1)[2],/circulação/);
});
