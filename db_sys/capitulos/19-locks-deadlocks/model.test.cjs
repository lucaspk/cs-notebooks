const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('./model.js');
test('fenômeno e adaptador 19',()=>{assert.equal(m.inspect().deadlock,true);assert.equal(m.inspect().resolved,true);assert.equal(m.inspect({order:'same'}).deadlock,false);assert.deepEqual(m.evaluate({}),m.inspect().rows);});
