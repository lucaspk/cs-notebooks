'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
test('23-firewall-estado: resultado utilizável e cenário alternativo',()=>{
const rows=M.evaluate({});
assert.match(rows.find(r=>r[1]==='Entrada UDP')[3],/^ACCEPT/);assert.match(M.evaluate({wrongPeer:true}).find(r=>r[1]==='Entrada UDP')[3],/^DROP/);
});
