const {test}=require('node:test');const assert=require('node:assert/strict');const model=require('./model.js');
test('fenômeno do capítulo 10',()=>{assert.deepEqual(model.inspect().conflicts,['BD']);assert.deepEqual(model.inspect({layout:'split'}).conflicts,[]);assert.equal(model.inspect({decomposition:'unsafe'}).spurious.length,2);assert.deepEqual(model.evaluate({}),model.inspect().rows);});
