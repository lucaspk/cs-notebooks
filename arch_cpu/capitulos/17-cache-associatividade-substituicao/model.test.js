'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('associatividade: mesma capacidade total e vítimas distintas LRU/FIFO',()=>{const trace='0,1,0,2,0';A.equal(M.cache(trace,1,1,2,'lru').hits,2);A.equal(M.cache(trace,1,1,2,'fifo').hits,1);A.equal(M.cache(trace,1,1,1,'lru').hits,0);for(const policy of ['lru','fifo']){const r=M.cache('0,2,0,2',1,2,2,policy);A.equal(r.hits,2);A.equal(r.misses,2);}});
