const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('./model.js');
test('fenômeno e adaptador 14',()=>{assert.equal(m.inspect().candidates.length,4);assert.equal(m.inspect({order:'day-tenant'}).candidates.length,12);assert.equal(m.inspect({projection:'amount'}).fetches,4);assert.deepEqual(m.evaluate({}),m.inspect().rows);});
