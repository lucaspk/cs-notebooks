const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('./model.js');
test('fenômeno e adaptador 13',()=>{assert.deepEqual(m.inspect().result,[30,31,32,33,34,35]);assert.equal(m.inspect({fanout:'4'}).pageReads,4);assert.deepEqual(m.evaluate({}),m.inspect().rows);});
