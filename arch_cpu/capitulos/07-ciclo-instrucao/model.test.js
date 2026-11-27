'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('fetch decode execute: PC e estado após cada instrução',()=>{const r=M.machine('MOV R0 3; MOV R1 4; ADD R0 R1; HALT');A.deepEqual(r.rows.map(row=>Number(row[0].split(' · ')[0])),[0,1,2,3]);A.deepEqual(r.regs,[7,4,0,0]);A.equal(r.pc,4);A.equal(r.halted,true);A.throws(()=>M.machine('HALT 9'));});
