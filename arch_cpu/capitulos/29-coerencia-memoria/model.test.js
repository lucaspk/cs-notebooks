'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
function sequences(alphabet,max,fn,a=[]){fn(a);if(a.length===max)return;for(const v of alphabet)sequences(alphabet,max,fn,a.concat(v));}
test('MSI: coerência monolinha contra histórico serial e exclusividade M em todos prefixos pequenos',()=>{sequences(['R0','R1','W0 7','W1 9'],5,a=>{const r=M.coherence(a.join(';'));let last=0;for(const token of a)if(token.startsWith('W'))last=Number(token.slice(3));A.ok(r.state.filter(x=>x==='M').length<=1);for(let cpu=0;cpu<2;cpu++)if(r.state[cpu]!=='I')A.equal(r.data[cpu],last);if(!r.state.includes('M'))A.equal(r.mem,last);});const r=M.coherence('W0 7;W1 9;R0');A.deepEqual(r.state,['S','S']);A.deepEqual(r.data,[9,9]);A.equal(r.mem,9);});
