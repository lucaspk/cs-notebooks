'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('bases: todos padrões até12bits recompõem valor por pesos e hexadecimal',()=>{for(let w=1;w<=12;w++)for(let n=0;n<2**w;n++){const r=M.bases(n,w);A.equal(r.bits.length,w);A.equal([...r.bits].reduce((sum,b,i)=>sum+Number(b)*2**(w-1-i),0),n);A.equal(parseInt(r.hex,16),n);}A.throws(()=>M.bases(16,4));A.throws(()=>M.bases(-1));});
