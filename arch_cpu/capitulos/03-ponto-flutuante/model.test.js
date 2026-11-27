'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('float32: exatos, erro decimal, empate em2^24 e subnormal',()=>{A.equal(M.floating(.5).stored,.5);A.equal(M.floating(.1).stored,13421773/134217728);A.equal(M.floating(16777217).stored,16777216);A.equal(M.floating(16777219).stored,16777220);A.equal(M.floating(2**-149).fraction,1);A.equal(M.floating(2**-149).exponent,0);A.equal(M.floating(-0).sign,'1');A.throws(()=>M.floating(Infinity));});
