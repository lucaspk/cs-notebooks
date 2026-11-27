'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('21-dhcp-atribuicao: resultado utilizável e cenário alternativo',()=>{
const rows=M.evaluate({});
assert.equal(rows.at(-1)[0],40);assert.match(rows.at(-1)[3],/120/);assert.match(M.evaluate({service:'down'}).at(-1)[3],/Cessar uso/);
});
