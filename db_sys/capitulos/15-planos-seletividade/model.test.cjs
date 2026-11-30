const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('./model.js');
test('fenômeno e adaptador 15',()=>{assert.equal(m.inspect().chosen,'index');assert.equal(m.inspect().observed.index,405);assert.equal(m.inspect({estimate:10}).chosen,'scan');assert.deepEqual(m.evaluate({}),m.inspect().rows);});
