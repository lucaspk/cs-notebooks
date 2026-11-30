const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('./model.js');
test('fenômeno e adaptador 12',()=>{assert.equal(m.inspect().capacity,15);assert.equal(m.inspect().totalPages,7);assert.equal(m.inspect().targetPage,6);assert.equal(m.inspect({pageSize:'1024',access:'direct'}).reads,1);assert.deepEqual(m.evaluate({}),m.inspect().rows);});
