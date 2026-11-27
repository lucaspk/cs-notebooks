(function(root){
'use strict';
// Linguagem Caderno: inteiros seguros, booleanos e blocos com escopo léxico.
class Diagnostic extends Error {
  constructor(phase,message,at=0){super(phase+' @'+at+': '+message);this.name='Diagnostic';this.phase=phase;this.at=at;}
}
const fail=(phase,message,at)=>{throw new Diagnostic(phase,message,at);};
function lex(source){
  if(typeof source!=='string'||source.length>2000) fail('léxico','fonte deve ter até 2000 caracteres');
  const tokens=[];let i=0;
  const keywords=new Set(['let','print','if','else','while','true','false']);
  while(i<source.length){
    if(/\s/.test(source[i])){i++;continue;}
    if(source.slice(i,i+2)==='//'){while(i<source.length&&source[i]!=='\n')i++;continue;}
    const at=i, c=source[i];
    if(/[0-9]/.test(c)){
      while(i<source.length&&/[0-9]/.test(source[i]))i++;
      const text=source.slice(at,i),value=Number(text);
      if(!Number.isSafeInteger(value))fail('léxico','literal fora dos inteiros seguros',at);
      tokens.push({kind:'num',text,value,at});continue;
    }
    if(/[A-Za-z_]/.test(c)){
      while(i<source.length&&/[A-Za-z_0-9]/.test(source[i]))i++;
      const text=source.slice(at,i);tokens.push({kind:keywords.has(text)?text:'id',text,at});continue;
    }
    if(source.slice(i,i+2)==='=='){tokens.push({kind:'==',text:'==',at});i+=2;continue;}
    if('+-*/<!=;(){}'.includes(c)){tokens.push({kind:c,text:c,at});i++;continue;}
    fail('léxico','caractere não reconhecido '+JSON.stringify(c),at);
  }
  tokens.push({kind:'eof',text:'',at:i});return tokens;
}
function parse(source){
  const tokens=Array.isArray(source)?source:lex(source);let p=0,depth=0;
  const peek=()=>tokens[p],take=kind=>{const t=peek();if(t.kind!==kind)fail('sintaxe','esperado '+kind+', encontrado '+t.kind,t.at);p++;return t;};
  const precedence={'==':1,'<':2,'+':3,'-':3,'*':4,'/':4};
  function expression(min=0){
    if(++depth>80)fail('sintaxe','aninhamento excede 80',peek().at);
    let node,t=peek();
    if(t.kind==='num'){p++;node={kind:'literal',value:t.value,at:t.at};}
    else if(t.kind==='true'||t.kind==='false'){p++;node={kind:'literal',value:t.kind==='true',at:t.at};}
    else if(t.kind==='id'){p++;node={kind:'variable',name:t.text,at:t.at};}
    else if(t.kind==='('){p++;node=expression();take(')');}
    else if(t.kind==='-'||t.kind==='!'){p++;node={kind:'unary',op:t.kind,arg:expression(5),at:t.at};}
    else fail('sintaxe','expressão esperada',t.at);
    while(Object.hasOwn(precedence,peek().kind)&&precedence[peek().kind]>=min){
      const op=peek();p++;node={kind:'binary',op:op.kind,left:node,right:expression(precedence[op.kind]+1),at:op.at};
    }
    depth--;return node;
  }
  function block(){const t=take('{'),body=[];if(++depth>80)fail('sintaxe','aninhamento excede 80',t.at);while(peek().kind!=='}'){if(peek().kind==='eof')fail('sintaxe','bloco sem }',peek().at);body.push(statement());}take('}');depth--;return {kind:'block',body,at:t.at};}
  function statement(){
    const t=peek();
    if(t.kind==='{')return block();
    if(t.kind==='let'){p++;const id=take('id');take('=');const value=expression();take(';');return {kind:'let',name:id.text,value,at:t.at};}
    if(t.kind==='id'){p++;take('=');const value=expression();take(';');return {kind:'assign',name:t.text,value,at:t.at};}
    if(t.kind==='print'){p++;const value=expression();take(';');return {kind:'print',value,at:t.at};}
    if(t.kind==='if'||t.kind==='while'){
      p++;take('(');const test=expression();take(')');const body=block();let otherwise=null;
      if(t.kind==='if'&&peek().kind==='else'){p++;otherwise=block();}
      return {kind:t.kind,test,body,otherwise,at:t.at};
    }
    fail('sintaxe','comando esperado, encontrado '+t.kind,t.at);
  }
  const body=[];while(peek().kind!=='eof')body.push(statement());return {kind:'program',body,at:0};
}
function analyze(input){
  // A análise produz uma cópia anotada; não altera a árvore fornecida.
  const ast=typeof input==='string'?parse(input):JSON.parse(JSON.stringify(input));
  const scopes=[new Map()],symbols=[];let counter=0;
  function lookup(name,at){for(let i=scopes.length-1;i>=0;i--)if(scopes[i].has(name))return scopes[i].get(name);fail('semântica','nome não declarado '+name,at);}
  function expr(n){
    if(n.kind==='literal')return n.type=typeof n.value==='boolean'?'bool':'int';
    if(n.kind==='variable'){const s=lookup(n.name,n.at);n.binding=s.binding;return n.type=s.type;}
    if(n.kind==='unary'){const type=expr(n.arg),wanted=n.op==='!'?'bool':'int';if(type!==wanted)fail('tipos','operador '+n.op+' exige '+wanted,n.at);return n.type=wanted;}
    const l=expr(n.left),r=expr(n.right);
    if(n.op==='=='){if(l!==r)fail('tipos','== exige tipos iguais',n.at);return n.type='bool';}
    if(l!=='int'||r!=='int')fail('tipos','operador '+n.op+' exige int',n.at);
    return n.type=n.op==='<'?'bool':'int';
  }
  function stmt(n){
    if(n.kind==='program'){n.body.forEach(stmt);return;}
    if(n.kind==='block'){scopes.push(new Map());n.body.forEach(stmt);scopes.pop();return;}
    if(n.kind==='let'){
      const scope=scopes[scopes.length-1];if(scope.has(n.name))fail('semântica','declaração repetida '+n.name,n.at);
      const type=expr(n.value),symbol={name:n.name,type,binding:'b'+counter+++'_'+n.name,depth:scopes.length-1,at:n.at};
      scope.set(n.name,symbol);symbols.push(symbol);n.binding=symbol.binding;return;
    }
    if(n.kind==='assign'){const symbol=lookup(n.name,n.at);if(expr(n.value)!==symbol.type)fail('tipos','atribuição muda tipo de '+n.name,n.at);n.binding=symbol.binding;return;}
    if(n.kind==='print'){expr(n.value);return;}
    if(expr(n.test)!=='bool')fail('tipos','condição exige bool',n.at);
    stmt(n.body);if(n.otherwise)stmt(n.otherwise);
  }
  stmt(ast);return {ast,symbols};
}
function integer(value,at){if(!Number.isSafeInteger(value))fail('execução','resultado fora dos inteiros seguros',at);return value;}
function operation(op,a,b,at){
  if(op==='neg')return integer(-a,at);
  if(op==='not')return !a;
  if(op==='add')return integer(a+b,at);
  if(op==='sub')return integer(a-b,at);
  if(op==='mul')return integer(a*b,at);
  if(op==='div'){if(b===0)fail('execução','divisão por zero',at);return integer(Math.trunc(a/b),at);}
  if(op==='lt')return a<b;
  if(op==='eq')return a===b;
  fail('execução','operação desconhecida '+op,at);
}
const ops={'+':'add','-':'sub','*':'mul','/':'div','<':'lt','==':'eq'};
function interpret(input,limit=1000){
  const ast=typeof input==='string'?analyze(input).ast:analyze(input).ast;
  let steps=0;const env=[new Map()],output=[],trace=[];
  function tick(at){if(++steps>limit)fail('execução','limite de '+limit+' passos',at);}
  function scope(name,at){for(let i=env.length-1;i>=0;i--)if(env[i].has(name))return env[i];fail('execução','nome ausente '+name,at);}
  function expr(n){tick(n.at);if(n.kind==='literal')return n.value;if(n.kind==='variable')return scope(n.name,n.at).get(n.name);if(n.kind==='unary')return operation(n.op==='-'?'neg':'not',expr(n.arg),undefined,n.at);return operation(ops[n.op],expr(n.left),expr(n.right),n.at);}
  function stmt(n){
    tick(n.at);
    if(n.kind==='program'){n.body.forEach(stmt);return;}
    if(n.kind==='block'){env.push(new Map());n.body.forEach(stmt);env.pop();return;}
    if(n.kind==='let'){const value=expr(n.value);env[env.length-1].set(n.name,value);trace.push([n.at,'declarar '+n.name,String(value)]);return;}
    if(n.kind==='assign'){const target=scope(n.name,n.at),value=expr(n.value);target.set(n.name,value);trace.push([n.at,'atribuir '+n.name,String(value)]);return;}
    if(n.kind==='print'){const value=expr(n.value);output.push(value);trace.push([n.at,'print',String(value)]);return;}
    if(n.kind==='if'){if(expr(n.test))stmt(n.body);else if(n.otherwise)stmt(n.otherwise);return;}
    while(expr(n.test)){stmt(n.body);tick(n.at);}
  }
  stmt(ast);return {output,trace,steps,globals:Object.fromEntries(env[0])};
}
function lower(input){
  const {ast,symbols}=analyze(input);const code=[];let temp=0,label=0;
  const fresh=()=>'t'+temp++, mark=()=>'L'+label++,emit=i=>{code.push(i);};
  function expr(n){
    if(n.kind==='variable')return n.binding;
    const dst=fresh();
    if(n.kind==='literal')emit({op:'const',dst,value:n.value,at:n.at});
    else if(n.kind==='unary'){const a=expr(n.arg);emit({op:n.op==='-'?'neg':'not',dst,a,at:n.at});}
    else {const a=expr(n.left),b=expr(n.right);emit({op:ops[n.op],dst,a,b,at:n.at});}
    return dst;
  }
  function stmt(n){
    if(n.kind==='program'||n.kind==='block'){n.body.forEach(stmt);return;}
    if(n.kind==='let'||n.kind==='assign'){const a=expr(n.value);emit({op:'copy',dst:n.binding,a,at:n.at});return;}
    if(n.kind==='print'){emit({op:'print',a:expr(n.value),at:n.at});return;}
    if(n.kind==='if'){
      const no=mark(),end=mark();emit({op:'jz',a:expr(n.test),target:no,at:n.at});stmt(n.body);emit({op:'jump',target:end,at:n.at});emit({op:'label',name:no,at:n.at});if(n.otherwise)stmt(n.otherwise);emit({op:'label',name:end,at:n.at});return;
    }
    const start=mark(),end=mark();emit({op:'label',name:start,at:n.at});emit({op:'jz',a:expr(n.test),target:end,at:n.at});stmt(n.body);emit({op:'jump',target:start,at:n.at});emit({op:'label',name:end,at:n.at});
  }
  stmt(ast);return {code,symbols};
}
function labels(code){const map=new Map();code.forEach((i,p)=>{if(i.op==='label'){if(map.has(i.name))fail('IR','rótulo duplicado '+i.name,p);map.set(i.name,p);}});code.forEach((i,p)=>{if((i.op==='jump'||i.op==='jz')&&!map.has(i.target))fail('IR','destino ausente '+i.target,p);});return map;}
function execute(code,limit=3000){
  const targets=labels(code),env=new Map(),output=[],trace=[];let pc=0,steps=0;
  const read=(name,at)=>{if(!env.has(name))fail('IR','leitura sem definição '+name,at);return env.get(name);};
  while(pc<code.length){
    if(++steps>limit)fail('execução','limite de '+limit+' instruções',code[pc].at);
    const i=code[pc],old=pc;pc++;
    if(i.op==='const')env.set(i.dst,i.value);
    else if(i.op==='copy')env.set(i.dst,read(i.a,i.at));
    else if(i.op==='print')output.push(read(i.a,i.at));
    else if(i.op==='jump')pc=targets.get(i.target);
    else if(i.op==='jz'){if(!read(i.a,i.at))pc=targets.get(i.target);}
    else if(i.op!=='label')env.set(i.dst,operation(i.op,read(i.a,i.at),i.b===undefined?undefined:read(i.b,i.at),i.at));
    trace.push([old,format(i),i.dst?String(env.get(i.dst)):'pc='+pc]);
  }
  return {output,env:Object.fromEntries(env),steps,trace};
}
function format(i){if(i.op==='const')return i.dst+' = '+i.value;if(i.op==='label')return i.name+':';if(i.op==='jump')return 'jump '+i.target;if(i.op==='jz')return 'if !'+i.a+' jump '+i.target;if(i.op==='print')return 'print '+i.a;return i.dst+' = '+i.op+' '+i.a+(i.b===undefined?'':' '+i.b);}
function successors(code){const targets=labels(code);return code.map((i,p)=>i.op==='jump'?[targets.get(i.target)]:i.op==='jz'?[...new Set([targets.get(i.target),...(p+1<code.length?[p+1]:[])])]:p+1<code.length?[p+1]:[]);}
function cfg(code){
  if(!code.length)return [];
  const targets=labels(code),leaders=new Set([0]);
  code.forEach((i,p)=>{if(i.op==='label')leaders.add(p);if(i.op==='jump'||i.op==='jz'){leaders.add(targets.get(i.target));if(p+1<code.length)leaders.add(p+1);}});
  const starts=[...leaders].sort((a,b)=>a-b),owner=new Map();
  const blocks=starts.map((start,id)=>{const end=(starts[id+1]??code.length)-1;for(let p=start;p<=end;p++)owner.set(p,id);return {id,start,end,code:code.slice(start,end+1)};});
  const next=successors(code);for(const b of blocks)b.successors=[...new Set(next[b.end].map(p=>owner.get(p)))];return blocks;
}
const uses=i=>[i.a,i.b].filter(x=>x!==undefined),same=(a,b)=>a.size===b.size&&[...a].every(x=>b.has(x));
function liveness(code){
  const next=successors(code),inside=code.map(()=>new Set()),outside=code.map(()=>new Set());let rounds=0,changed=true;
  while(changed){changed=false;rounds++;for(let p=code.length-1;p>=0;p--){const out=new Set(next[p].flatMap(s=>[...inside[s]])),input=new Set([...uses(code[p]),...[...out].filter(x=>x!==code[p].dst)]);if(!same(out,outside[p])||!same(input,inside[p]))changed=true;inside[p]=input;outside[p]=out;}}
  return {rounds,inside:inside.map(x=>[...x].sort()),outside:outside.map(x=>[...x].sort())};
}
function fold(code){
  // Conservador: só propaga constantes em um bloco. Falhas possíveis permanecem.
  const result=[],changes=[];
  for(const block of cfg(code)){
    const known=new Map();
    block.code.forEach((original,offset)=>{
      let i={...original};
      if(i.op==='const')known.set(i.dst,i.value);
      else if(i.dst){
        const can=uses(i).every(x=>known.has(x));let value,okay=false;
        if(can){try{value=i.op==='copy'?known.get(i.a):operation(i.op,known.get(i.a),known.get(i.b),i.at);okay=true;}catch(e){if(!(e instanceof Diagnostic))throw e;}}
        if(okay){i={op:'const',dst:i.dst,value,at:i.at};known.set(i.dst,value);changes.push([block.start+offset,format(original),format(i)]);}
        else known.delete(i.dst);
      }
      result.push(i);
    });
  }
  return {code:result,changes};
}
function deadCode(code){
  const info=liveness(code),removed=[];
  // Aritmética pode falhar. Só const/copy são removidos sem prova adicional.
  const result=code.filter((i,p)=>{const drop=(i.op==='const'||i.op==='copy')&&!info.outside[p].includes(i.dst);if(drop)removed.push([p,format(i),'destino não vivo']);return !drop;});
  return {code:result,removed};
}
function pipeline(source,optimize=false){const tokens=lex(source),ast=parse(tokens),semantic=analyze(ast),ir=lower(ast);let code=ir.code,changes=[];if(optimize){const folded=fold(code);const dead=deadCode(folded.code);code=dead.code;changes=[...folded.changes,...dead.removed];}const interpreted=interpret(ast),compiled=execute(code);return {tokens,ast:semantic.ast,symbols:semantic.symbols,original:ir.code,code,interpreted,compiled,changes};}
const api={Diagnostic,lex,parse,analyze,interpret,lower,execute,format,cfg,liveness,fold,deadCode,pipeline,operation};
root.CompilerCore=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
