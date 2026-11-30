const {test}=require('node:test');const assert=require('node:assert/strict');
const model=require('./model.js');
test('adaptador 04 expõe evidências e modelo independente',()=>{
 const first=model.inspect();assert.ok(Array.isArray(first.rows));assert.deepEqual(model.evaluate({}),first.rows);
 first.rows.length=0;assert.ok(model.inspect().rows.length>0);
});
