'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('tradução aninhada: todos endereços contra composição aritmética e faltas por estágio',()=>{const guest=[2,0,3,1],host=[5,6,7,4];for(let a=0;a<16;a++){const g=guest[Math.floor(a/4)]*4+a%4,h=host[Math.floor(g/4)]*4+g%4,r=M.nested(a,4,guest.join(','),host.join(','),2,10,20);A.equal(r.guestPhysical,g);A.equal(r.hostPhysical,h);A.equal(r.cycles,50);}A.equal(M.nested(13,4,'2,0,3,1','5,-,7,4').fault,'host');A.equal(M.nested(13,4,'2,0,3,-','5,6,7,4').fault,'convidado');});
