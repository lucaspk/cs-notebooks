const {test}=require('node:test');const assert=require('node:assert/strict');const model=require('./model.js');
test('fenômeno do capítulo 06',()=>{assert.equal(model.inspect().result.length,3);assert.equal(model.inspect({placement:'where'}).result.length,1);assert.equal(model.inspect({placement:'none'}).result.length,4);assert.deepEqual(model.evaluate({}),model.inspect().rows);});
