const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('./model.js');
test('fenômeno e adaptador 18',()=>{assert.equal(m.inspect().anomaly,true);assert.equal(m.inspect({level:'snapshot'}).anomaly,false);assert.equal(m.inspect({scenario:'write-skew',level:'snapshot'}).anomaly,true);assert.deepEqual(m.evaluate({}),m.inspect().rows);});
