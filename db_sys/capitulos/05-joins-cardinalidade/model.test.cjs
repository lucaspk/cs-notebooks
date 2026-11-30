const {test}=require('node:test');const assert=require('node:assert/strict');const model=require('./model.js');
test('fenômeno do capítulo 05',()=>{assert.equal(model.inspect().result.length,3);assert.equal(model.inspect({extra:true}).result.length,4);assert.equal(model.inspect({mode:'cross'}).result.length,9);assert.deepEqual(model.evaluate({}),model.inspect().rows);});
