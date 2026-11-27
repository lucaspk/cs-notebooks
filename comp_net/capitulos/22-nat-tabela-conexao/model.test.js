'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('22-nat-tabela-conexao: resultado utilizável e cenário alternativo',()=>{
const rows=M.evaluate({});
assert.equal(rows.at(-1)[2],'192.0.2.10:5000');assert.equal(M.evaluate({idle:30}).at(-1)[2],'Sem associação');
});
