'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('máquina: execução, load/store preservam células e registradores distintos',()=>{let r=M.machine('LD R0 0; MOV R1 2; ADD R0 R1; ST R0 1; HALT','0,0,0,0','5,0');A.deepEqual(r.regs,[7,2,0,0]);A.deepEqual(r.memory,[5,7]);A.equal(r.rows.length,5);A.equal(r.halted,true);A.throws(()=>M.machine('LD R0 9'));A.throws(()=>M.machine('RET'));});
