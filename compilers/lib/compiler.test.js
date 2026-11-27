const {test}=require('node:test');const assert=require('node:assert/strict');const C=require('./compiler.js');const M=require('./machines.js');
function outputs(source){const r=C.pipeline(source,true),stack=M.runStack(M.stackCode(r.code));assert.deepEqual(r.interpreted.output,r.compiled.output,source);assert.deepEqual(stack.output,r.compiled.output,source);return r.compiled.output;}
test('aritmética: referência independente, sinais e ordem em 1717 programas',()=>{
 let checked=0;
 for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)for(const op of ['+','-','*','/','<','==']){
  if(op==='/'&&b===0)continue;
  const expected=op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:op==='/'?Math.trunc(a/b):op==='<'?a<b:a===b;
  assert.deepEqual(outputs('print ('+a+')'+op+'('+b+');'),[expected]);checked++;
 }
 assert.equal(checked,1717);
});
test('precedência, associatividade e operandos unários',()=>{
 assert.deepEqual(outputs('print 8-3-1; print 8-(3-1); print 2+3*4; print (2+3)*4; print !false; print -7/3;'),[4,6,14,20,true,-2]);
 const expr=C.parse('print 8-3-1;').body[0].value;assert.equal(expr.op,'-');assert.equal(expr.left.op,'-');assert.equal(expr.right.value,1);
});
test('léxico máximo, comentários e origem dos diagnósticos',()=>{
 assert.equal(C.lex('letter==12')[0].text,'letter');assert.equal(C.lex('letter==12')[1].kind,'==');assert.equal(C.lex('// @\nprint 1;')[0].at,5);
 for(const [source,phase]of [['@','léxico'],['print 1','sintaxe'],['print y;','semântica'],['print true+1;','tipos']])assert.throws(()=>C.pipeline(source),e=>e.phase===phase);
 assert.throws(()=>C.lex('9007199254740992'),/inteiros seguros/);assert.throws(()=>C.lex(' '.repeat(2001)),/2000/);
});
test('escopo léxico: inicializador externo, atribuição próxima e rejeição de duplicatas',()=>{
 assert.deepEqual(outputs('let x=2; {let x=x+1; print x;} print x;'),[3,2]);
 assert.deepEqual(outputs('let x=2; {x=x+1;} print x;'),[3]);
 const src='let x=1; if(true){let x=9; {let x=x+1; print x;} print x;} print x;';assert.deepEqual(outputs(src),[10,9,1]);
 assert.throws(()=>C.analyze('let x=1; let x=2;'),/repetida/);assert.throws(()=>C.analyze('{let y=1;} print y;'),/não declarado/);assert.throws(()=>C.analyze('let x=x+1;'),/não declarado/);
});
test('regras de tipos sem coerção, inclusive nos ramos não executados',()=>{
 for(const source of ['if(1){print 2;}','let x=1; x=true;','print 1==true;','print !1;','print -false;','print true<false;'])assert.throws(()=>C.analyze(source),e=>e.phase==='tipos');
 assert.throws(()=>C.analyze('if(false){print missing;}'),/não declarado/);
 assert.equal(C.analyze('print 1/0;').ast.body.length,1);assert.deepEqual(outputs('print (3<5)==true;'),[true]);
});
test('laços e ramos contra fórmula independente, antes e depois da otimização',()=>{
 for(let n=0;n<=16;n++){
  assert.deepEqual(outputs('let i=0; let s=0; while(i<'+n+'){s=s+i;i=i+1;} print s;'),[n===0?0:n*(n-1)/2]);
  assert.deepEqual(outputs('let i=0; while(i<'+n+'){if(i<3){print i;}else{print -i;}i=i+1;}'),Array.from({length:n},(_,i)=>i<3?i:-i));
 }
});
test('aritmética potencialmente falha permanece observável mesmo com resultado morto',()=>{
 for(const source of ['let z=1/0; print 2;','let z=9007199254740991+1; print 2;']){
  const original=C.lower(source).code,folded=C.fold(original).code,dead=C.deadCode(folded).code;
  assert.throws(()=>C.interpret(source),/execução/);assert.throws(()=>C.execute(original),/execução/);assert.throws(()=>C.execute(dead),/execução/);assert.throws(()=>M.runStack(M.stackCode(dead)),/execução/);
 }
 assert.throws(()=>C.interpret('while(true){}',30),/limite/);assert.throws(()=>C.execute(C.lower('while(true){}').code,30),/limite/);
});
test('CFG: líderes e sucessores exatos em IR independente',()=>{
 const code=[{op:'const',dst:'a',value:true},{op:'jz',a:'a',target:'no'},{op:'print',a:'a'},{op:'jump',target:'end'},{op:'label',name:'no'},{op:'print',a:'a'},{op:'label',name:'end'}];
 assert.deepEqual(C.cfg(code).map(b=>[b.start,b.end,b.successors]),[[0,1,[2,1]],[2,3,[3]],[4,5,[3]],[6,6,[]]]);
 assert.throws(()=>C.cfg([{op:'jump',target:'missing'}]),/destino ausente/);assert.deepEqual(C.cfg([]),[]);
});
test('liveness verificada por busca de uso futuro antes da redefinição',()=>{
 for(const source of ['let x=1; x=2; print x;','let i=0; while(i<3){print i;i=i+1;}','let x=2; if(x<3){x=x+1;}else{x=9;} print x;']){
  const code=C.lower(source).code,info=C.liveness(code),label=new Map(code.map((i,p)=>[i.name,p]).filter(x=>x[0]!==undefined));
  const next=code.map((i,p)=>i.op==='jump'?[label.get(i.target)]:i.op==='jz'?[label.get(i.target),p+1].filter(x=>x<code.length):p+1<code.length?[p+1]:[]),names=[...new Set(code.flatMap(i=>[i.dst,i.a,i.b].filter(x=>x!==undefined)))];
  function needed(start,name){const seen=new Set(),todo=[start];while(todo.length){const p=todo.pop();if(seen.has(p))continue;seen.add(p);const i=code[p];if(i.a===name||i.b===name)return true;if(i.dst!==name)todo.push(...next[p]);}return false;}
  code.forEach((_,p)=>{assert.deepEqual(info.inside[p],names.filter(name=>needed(p,name)).sort());assert.deepEqual(info.outside[p],names.filter(name=>next[p].some(q=>needed(q,name))).sort());});
 }
});
test('fold intrabloco não transporta fatos através de junções',()=>{
 const code=C.lower('let x=2; if(true){x=3;}else{x=4;} print x+1;').code,r=C.fold(code);
 assert.ok(r.code.some(i=>i.op==='add'));assert.deepEqual(C.execute(r.code).output,[4]);
});
test('DCE conservadora pode ser incompleta sem remover efeitos',()=>{
 const code=C.lower('let x=1;x=2;print x;').code,r=C.deadCode(code);assert.equal(r.removed.length,1);assert.deepEqual(C.execute(r.code).output,[2]);
 assert.ok(r.code.some(i=>i.op==='print'));assert.ok(r.code.some(i=>i.op==='const'&&i.value===1));
 const twice=C.deadCode(r.code);assert.ok(twice.removed.length>0);assert.deepEqual(C.execute(twice.code).output,[2]);
});
test('a tradução não modifica a AST fornecida pelo chamador',()=>{
 const ast=C.parse('let x=2;print x+1;'),before=JSON.stringify(ast);C.analyze(ast);C.lower(ast);C.interpret(ast);assert.equal(JSON.stringify(ast),before);
});
