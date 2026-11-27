'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('25-ipv6-essencial: resultado utilizável e cenário alternativo',()=>{
const rows=M.evaluate({});
assert.equal(rows.find(r=>r[0]==='Neighbor Solicitation')[1],'ff02::1:ff00:0020');assert.match(M.evaluate({destination:'2001:db8:2::20',router:false}).at(-1)[1],/Sem roteador/);
});
