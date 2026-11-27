'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('30-design-rede-minimo: evidência do fenômeno e alternativa',()=>{
const rows=M.evaluate({});
assert.equal(rows.at(-1)[1],'Caminho coerente no modelo');assert.equal(M.evaluate({listen:'loopback'}).at(-1)[2],'Socket da aplicação');
});
