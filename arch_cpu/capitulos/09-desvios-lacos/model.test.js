'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('laço: contagem2n+2 para npositivo; teste no fim não executa zero iterações',()=>{for(let n=1;n<=20;n++){const r=M.machine('MOV R0 '+n+'; DEC R0; JNZ R0 1; HALT');A.equal(r.regs[0],0);A.equal(r.rows.length,2*n+2);A.equal(r.halted,true);}const r=M.machine('MOV R0 0; DEC R0; JNZ R0 1; HALT');A.equal(r.truncated,true);A.ok(r.regs[0]<0);});
