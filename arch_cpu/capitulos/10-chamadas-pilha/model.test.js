'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('chamadas: LIFO aninhado e recursivo, pilha vazia no retorno final',()=>{let r=M.machine('MOV R0 1; CALL 4; HALT; HALT; CALL 7; ADD R0 R0; RET; ADD R0 R0; RET');A.equal(r.regs[0],4);A.deepEqual(r.stack,[]);A.ok(r.rows.some(x=>x[2].includes('pilha=[2,5]')));r=M.machine('MOV R0 3; CALL 3; HALT; DEC R0; JNZ R0 7; RET; HALT; CALL 3; RET');A.equal(r.regs[0],0);A.equal(r.halted,true);A.deepEqual(r.stack,[]);A.ok(r.rows.some(x=>x[2].includes('pilha=[2,8,8]')));});
