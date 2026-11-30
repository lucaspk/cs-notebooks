const {test}=require('node:test');const assert=require('node:assert/strict');const model=require('./model.js');
test('fenômeno do capítulo 09',()=>{assert.deepEqual(model.inspect().repeated,[2]);assert.deepEqual(model.inspect({method:'cursor'}).second.map(r=>r.id),[3,4]);assert.deepEqual(model.evaluate({}),model.inspect().rows);});
