const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('./model.js');
test('fenômeno e adaptador 16',()=>{assert.equal(m.inspect().result.length,4);assert.equal(m.inspect({memory:1}).probes,12);assert.equal(m.inspect({leftRepeat:2,rightRepeat:2}).result.length,16);assert.deepEqual(m.evaluate({}),m.inspect().rows);});
