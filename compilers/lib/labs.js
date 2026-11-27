(function(root){
'use strict';
const C=typeof module!=='undefined'&&module.exports?require('./compiler.js'):root.CompilerCore;
const M=typeof module!=='undefined'&&module.exports?require('./machines.js'):root.CompilerMachines;
function astRows(ast){const rows=[];function walk(n,path){if(!n||typeof n!=='object')return;if(n.kind)rows.push([path,n.kind,[n.op,n.name,n.binding,n.type,n.value===undefined?null:'valor='+n.value,'at='+n.at].filter(x=>x!==undefined&&x!==null).join('; ')]);for(const [key,child]of Object.entries(n)){if(Array.isArray(child))child.forEach((v,i)=>walk(v,path+'.'+key+'['+i+']'));else if(child&&typeof child==='object')walk(child,path+'.'+key);}}walk(ast,'program');return rows;}
function diagnostics(source){
 const rows=[];let tree;
 for(const [phase,fn]of [['léxico',()=>{const ts=C.lex(source);return ts.length+' tokens incluindo eof';}],['sintaxe',()=>{tree=C.parse(source);return tree.body.length+' comandos no nível superior';}],['semântica/tipos',()=>C.analyze(tree).symbols.map(s=>s.name+':'+s.type).join(', ')||'sem declarações'],['execução',()=>JSON.stringify(C.interpret(tree).output)]]){
  try{rows.push([phase,'aprovado',fn()]);}catch(e){rows.push([phase,'primeira falha',e.message]);break;}
 }
 return rows;
}
function evaluate(kind,s){
 if(kind==='tokens'||kind==='lexerror'){try{return C.lex(s.source).map(t=>[t.at,t.kind,t.kind==='eof'?'fim da fonte':t.text]);}catch(e){if(kind!=='lexerror')throw e;return [['Léxico','erro na posição '+e.at,e.message]];}}
 if(kind==='grammar'){const ast=C.parse(s.source),r=C.interpret(ast);return [['Saída',JSON.stringify(r.output),'precedência e associatividade declaradas'],...astRows(ast)];}
 if(kind==='ast')return astRows(C.parse(s.source));
 if(kind==='scope'||kind==='types'){
  const a=C.analyze(s.source),rows=a.symbols.map(x=>[x.binding,x.name+':'+x.type,'nível='+x.depth+'; at='+x.at]);
  if(kind==='scope')return [...rows,['Saída',JSON.stringify(C.interpret(s.source).output),'bindings distintos conservam sombreamento'],...astRows(a.ast).filter(r=>r[1]==='variable')];
  return [['Tipos','análise concluída','não executa valores nem prova ausência de falhas'],...rows,...astRows(a.ast).filter(r=>['binary','unary'].includes(r[1]))];
 }
 if(kind==='runtime'){const r=C.interpret(s.source);return [['Saída',JSON.stringify(r.output),'passos AST='+r.steps],['Globais',JSON.stringify(r.globals),'ambientes internos já descartados'],...r.trace];}
 if(kind==='calls'){const r=M.callFrames(s.n);return [['Resumo','fat='+r.value,'pico='+r.maxFrames+' frames'],...r.trace];}
 if(kind==='ir'){const code=C.lower(s.source).code,r=C.execute(code);return [['Saída',JSON.stringify(r.output),'instruções IR='+code.length],...code.map((i,p)=>[p,C.format(i),'at='+i.at])];}
 if(kind==='cfg'){const code=C.lower(s.source).code;return C.cfg(code).map(b=>['B'+b.id,'['+b.start+','+b.end+'] '+b.code.map(C.format).join(' ; '),'sucessores: '+(b.successors.map(i=>'B'+i).join(', ')||'fim')]);}
 if(kind==='live'){const code=C.lower(s.source).code,r=C.liveness(code);return [['Ponto fixo',r.rounds+' rodadas','IN=USE ∪ (OUT − DEF)'],...code.map((i,p)=>[p+' '+C.format(i),'IN={'+r.inside[p].join(', ')+'}','OUT={'+r.outside[p].join(', ')+'}'])];}
 if(kind==='fold'||kind==='dead'){
  const original=C.lower(s.source).code,folded=(kind==='fold'||s.fold)?C.fold(original):{code:original,changes:[]},dead=kind==='dead'?C.deadCode(folded.code):{code:folded.code,removed:[]};
  const result=[['Contrato',kind==='fold'?'constantes por bloco':'DCE const/copy mortos','IR bem formada; operações falhas permanecem'],...folded.changes.map(r=>['Dobrar '+r[0],r[1],r[2]]),...dead.removed.map(r=>['Remover '+r[0],r[1],r[2]]),...dead.code.map((i,p)=>['Final '+p,C.format(i),'at='+i.at])];
  try{result.push(['Execução',JSON.stringify(C.execute(dead.code).output),'efeitos conservados nesta entrada']);}catch(e){result.push(['Execução','falha conservada',e.message]);}
  return result;
 }
 if(kind==='hoist'){const r=M.hoist(s.n,s.divisor,s.strategy);return [['Resumo',r.error||'total='+r.total,'divisões='+r.divisions],...r.trace];}
 if(kind==='select'){const ir=C.lower(s.source).code,code=M.stackCode(ir),r=M.runStack(code);return [['Saída',JSON.stringify(r.output),'IR='+ir.length+'; alvo='+code.length+'; pico pilha='+r.maxStack],...r.trace];}
 if(kind==='registers'){const code=C.lower(s.source).code,r=M.runAllocated(code,s.registers);return [['Saída',JSON.stringify(r.output),'slots='+r.slots+'; leituras spill='+r.loads+'; escritas spill='+r.stores],...r.trace];}
 if(kind==='abi'){const r=M.abi(s.a,s.b,s.c,s.preserve);return [['Resumo','obtido='+r.value,'esperado pelo caller='+r.expected],...r.trace];}
 if(kind==='objects'){const o=M.objectFile(s.object);return [['Conteúdo',JSON.stringify(o.words),'palavras ainda relocáveis'],...Object.entries(o.symbols).map(([name,offset])=>['Símbolo',name,'offset='+offset+'; '+(o.exports.includes(name)?'exportado':'local')]),...o.relocations.map(r=>['Relocação offset '+r.offset,r.symbol,'addend='+r.addend])];}
 if(kind==='link'){const r=M.link([M.objectFile(s.a,'A'),M.objectFile(s.b,'B')],s.base);return [['Imagem',JSON.stringify(r.words),'base='+r.base],...r.layout.map(x=>['Layout '+x[0],'base='+x[1],'palavras='+x[2]]),...Object.entries(r.globals).map(([name,at])=>['Global',name,String(at)]),...r.patches.map(x=>['Corrigir '+x[0],x[1],x[2]])];}
 if(kind==='dynamic'){const r=M.dynamicLoad(s.base,s.version,s.policy);return r.trace;}
 if(kind==='diagnostics')return diagnostics(s.source);
 if(kind==='pipeline'){
  const r=C.pipeline(s.source,s.optimize),target=M.stackCode(r.code),machine=M.runStack(target);
  return [['Tokens',r.tokens.length,'inclui eof'],['Bindings',r.symbols.map(x=>x.binding).join(', '),'identidades distintas'],['IR',r.original.length+' → '+r.code.length,'alvo pilha='+target.length],['AST',JSON.stringify(r.interpreted.output),'passos='+r.interpreted.steps],['IR VM',JSON.stringify(r.compiled.output),'instruções executadas='+r.compiled.steps],['Pilha VM',JSON.stringify(machine.output),'instruções executadas='+machine.steps],['Concordância',JSON.stringify(r.interpreted.output)===JSON.stringify(r.compiled.output)&&JSON.stringify(machine.output)===JSON.stringify(r.compiled.output)?'sim nesta entrada':'divergência','não é prova universal'],...r.code.map((i,p)=>[p,C.format(i),'at='+i.at])];
 }
 throw new Error('Laboratório desconhecido: '+kind);
}
const api={evaluate,astRows,diagnostics,core:C,machines:M};root.CompilerLabs=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
