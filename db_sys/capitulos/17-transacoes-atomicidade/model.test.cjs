const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('./model.js');
test('fenômeno e adaptador 17',()=>{assert.deepEqual(m.inspect().persisted,[100,50]);assert.deepEqual(m.inspect({mode:'autocommit'}).persisted,[70,50]);assert.deepEqual(m.evaluate({}),m.inspect().rows);});
