const {test}=require('node:test');const assert=require('node:assert/strict');const C=require('./compiler.js'),M=require('./machines.js');
test('frames: fatorial e profundidade contra produto independente',()=>{let f=1;for(let n=0;n<=10;n++){if(n)f*=n;const r=M.callFrames(n);assert.equal(r.value,f);assert.equal(r.maxFrames,n+1);assert.equal(r.trace.length,2*(n+1));}assert.throws(()=>M.callFrames(11),/entre/);});
test('movimento de código: guarda necessária e equivalência em todo o domínio',()=>{
 for(let n=0;n<=12;n++)for(let d=-10;d<=10;d++){const a=M.hoist(n,d,'inside'),b=M.hoist(n,d,'guarded');assert.equal(a.error,b.error);assert.equal(a.total,b.total);if(d!==0)assert.equal(a.total,n===0?0:n*Math.trunc(10/d));}
 assert.equal(M.hoist(0,0,'inside').error,null);assert.equal(M.hoist(0,0,'unguarded').error,'divisão por zero');assert.equal(M.hoist(4,2,'guarded').divisions,1);
});
test('máquina de pilha: programa, underflow e limites',()=>{
 assert.deepEqual(M.runStack(M.stackCode(C.lower('print 7-2;print -7/3;').code)).output,[5,-2]);
 assert.throws(()=>M.runStack([{op:'SUB'}]),/underflow/);assert.throws(()=>M.runStack([{op:'LOAD',arg:'x'}]),/definição/);assert.throws(()=>M.runStack([{op:'LABEL',arg:'L'},{op:'JUMP',arg:'L'}],20),/limite/);
});
test('alocação: resultado independente e intervalos sem sobreposição nos registradores',()=>{
 for(let k=1;k<=4;k++)for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){
  const code=C.lower('let x='+a+'; let y='+b+';x=x+y;print (x+2)*(y-1);').code,r=M.runAllocated(code,k);assert.deepEqual(r.output,[(a+b+2)*(b-1)]);
  for(const i of r.intervals)for(const j of r.intervals)if(i!==j&&r.locations[i.name][0]==='R'&&r.locations[i.name]===r.locations[j.name])assert.ok(i.end<j.start||j.end<i.start);
 }
 assert.throws(()=>M.allocate(C.lower('if(true){print 1;}').code,2),/sem desvios/);
});
test('ABI: argumentos variam e o temporário vivo permanece 41',()=>{for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){const good=M.abi(a,b,3,true),bad=M.abi(a,b,3,false);assert.equal(good.value,a+b+44);assert.equal(bad.value,a+b+10);assert.notEqual(good.value,bad.value);}});
test('objetos e relocações: referência em duas bases e resolução local prioritária',()=>{
 const a=M.objectFile('export main;main:;word 7;addr helper+1','A'),b=M.objectFile('export helper;helper:;word 9','B');
 for(const base of [0,100,10000]){const r=M.link([a,b],base);assert.deepEqual(r.words,[7,base+3,9]);assert.equal(r.globals.helper,base+2);assert.deepEqual(r.patches,[['A:1','helper 1',String(base+3)]]);}
 const local=M.objectFile('helper:;word 2;addr helper;','C');assert.deepEqual(M.link([local,b],100).words,[2,100,9]);
});
test('símbolos especiais, limites e categorias de falha',()=>{
 const a=M.objectFile('export __proto__; __proto__:; word 1; addr constructor;','A'),b=M.objectFile('export constructor; constructor:; word 2;','B');const image=M.link([a,b],100);assert.equal(image.globals.__proto__,100);assert.equal(image.globals.constructor,102);assert.deepEqual(image.words,[1,102,2]);
 assert.throws(()=>M.objectFile('x:;x:;word 1'),/duplicado/);assert.throws(()=>M.objectFile('export missing;word 1'),/sem definição/);assert.throws(()=>M.objectFile('addr x+'+'9'.repeat(300)),/addend/);
 assert.throws(()=>M.link([M.objectFile('addr missing')]),/não resolvido/);assert.throws(()=>M.link([M.objectFile('export x;x:;word 1'),M.objectFile('export x;x:;word 2')]),/duplicada/);
});
test('linking dinâmico: endereço muda e o contrato permanece ou falha por versão',()=>{for(const p of ['eager','lazy']){assert.equal(M.dynamicLoad(1000,'v1',p).address,1004);assert.equal(M.dynamicLoad(1000,'v2',p).address,1012);assert.equal(M.dynamicLoad(1000,'v2',p).output,7);assert.equal(M.dynamicLoad(1000,'incompatible',p).output,null);}});
