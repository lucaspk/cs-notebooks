const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('./model.js');
test('fenômeno e adaptador 20',()=>{assert.equal(m.inspect().second,100);assert.equal(m.inspect({mode:'statement'}).second,120);assert.equal(m.inspect({start:'6',oldest:'6'}).reclaimOld,true);assert.deepEqual(m.evaluate({}),m.inspect().rows);});
