'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('I/O: polling arredonda observação e DMA não elimina custo de configuração',()=>{let r=M.io(64,95,10,'poll');A.equal(r.cpu,74);A.equal(r.observed,100);A.equal(r.polls,10);A.equal(M.io(64,95,10,'interrupt').cpu,68);A.equal(M.io(64,95,10,'dma').cpu,8);A.equal(M.io(1,95,10,'interrupt').cpu,5);A.equal(M.io(1,95,10,'dma').cpu,8);});
