'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('24-tls-confidencialidade: resultado utilizável e cenário alternativo',()=>{
const rows=M.evaluate({});
assert.match(rows.find(r=>r[0]==='Registro de aplicação')[1],/íntegro/);assert.ok(!M.evaluate({name:false}).some(r=>r[0]==='Registro de aplicação'));
});
