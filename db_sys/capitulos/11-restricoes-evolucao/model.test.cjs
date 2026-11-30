const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('./model.js');
test('fenômeno e adaptador 11',()=>{assert.equal(m.inspect({stage:4}).activated,true);assert.equal(m.inspect({mode:'direct'}).activated,false);assert.equal(m.inspect({stage:1}).protectedWrites,true);assert.deepEqual(m.evaluate({}),m.inspect().rows);});
