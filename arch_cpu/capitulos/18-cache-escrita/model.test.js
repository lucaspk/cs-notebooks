'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('escritas cache: dirty, expulsão, bypass e ausência de flush final',()=>{A.equal(M.cacheWrite('W0;W0;R1','back',true).writes,1);A.equal(M.cacheWrite('W0;W0;R1','through',true).writes,2);A.equal(M.cacheWrite('W0;W0;R1','back',false).writes,2);let r=M.cacheWrite('W0;W0','back',true);A.equal(r.writes,0);A.equal(r.dirty,true);r=M.cacheWrite('W0;W1;R2','back',false);A.equal(r.resident,2);A.equal(r.dirty,false);A.equal(r.writes,2);});
