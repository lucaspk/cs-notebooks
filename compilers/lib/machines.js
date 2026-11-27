(function(root){
'use strict';
const C=typeof module!=='undefined'&&module.exports?require('./compiler.js'):root.CompilerCore;
function bounded(value,min,max,label){if(!Number.isInteger(value)||value<min||value>max)throw new Error(label+' deve ser inteiro entre '+min+' e '+max);return value;}
function callFrames(n){
  bounded(n,0,10,'n');const stack=[],trace=[];let value=1;
  for(let k=n;k>=0;k--){stack.push({n:k,returnTo:k===n?'programa':'multiplicar por '+(k+1)});trace.push(['chamada',stack.map(f=>'fat('+f.n+')').join(' → '),'n='+k]);}
  while(stack.length){const f=stack.pop();if(f.n>0)value*=f.n;trace.push(['retorno','profundidade '+stack.length,'fat('+f.n+')='+value+' → '+f.returnTo]);}
  return {value,trace,maxFrames:n+1};
}
function hoist(n,divisor,strategy){
  bounded(n,0,12,'iterações');bounded(divisor,-10,10,'divisor');if(!['inside','unguarded','guarded'].includes(strategy))throw new Error('estratégia inválida');
  const trace=[];let divisions=0,total=0,factor;
  const divide=()=>{divisions++;if(divisor===0)throw new Error('divisão por zero');return Math.trunc(10/divisor);};
  try{
    if(strategy==='unguarded'||(strategy==='guarded'&&n>0)){factor=divide();trace.push(['pré-cabeçalho',String(factor),'divisões='+divisions]);}
    for(let i=0;i<n;i++){const v=strategy==='inside'?divide():factor;total+=v;trace.push(['iteração '+i,String(v),'total='+total]);}
    return {total,divisions,error:null,trace};
  }catch(e){trace.push(['falha',e.message,'divisões='+divisions]);return {total:null,divisions,error:e.message,trace};}
}
function stackCode(code){
  const out=[];
  for(const i of code){
    const add=(op,arg)=>out.push({op,arg,at:i.at});
    if(i.op==='label')add('LABEL',i.name);
    else if(i.op==='jump')add('JUMP',i.target);
    else if(i.op==='jz'){add('LOAD',i.a);add('JZ',i.target);}
    else if(i.op==='const'){add('PUSH',i.value);add('STORE',i.dst);}
    else if(i.op==='copy'){add('LOAD',i.a);add('STORE',i.dst);}
    else if(i.op==='print'){add('LOAD',i.a);add('PRINT');}
    else {add('LOAD',i.a);if(i.b!==undefined)add('LOAD',i.b);add(i.op.toUpperCase());add('STORE',i.dst);}
  }
  return out;
}
function runStack(code,limit=6000){
  const labels=new Map();code.forEach((i,p)=>{if(i.op==='LABEL')labels.set(i.arg,p);});
  const stack=[],env=new Map(),output=[],trace=[];let pc=0,steps=0,maxStack=0;
  const pop=()=>{if(!stack.length)throw new Error('underflow da pilha');return stack.pop();};
  while(pc<code.length){if(++steps>limit)throw new Error('limite de instruções da máquina de pilha');const at=pc,i=code[pc++];
    if(i.op==='PUSH')stack.push(i.arg);
    else if(i.op==='LOAD'){if(!env.has(i.arg))throw new Error('leitura sem definição '+i.arg);stack.push(env.get(i.arg));}
    else if(i.op==='STORE')env.set(i.arg,pop());
    else if(i.op==='PRINT')output.push(pop());
    else if(i.op==='JUMP'||i.op==='JZ'){
      const jump=i.op==='JUMP'||!pop();if(jump){if(!labels.has(i.arg))throw new Error('rótulo ausente');pc=labels.get(i.arg);}
    }else if(i.op!=='LABEL'){
      const unary=i.op==='NEG'||i.op==='NOT',b=unary?undefined:pop(),a=pop();stack.push(C.operation(i.op.toLowerCase(),a,b,i.at));
    }
    maxStack=Math.max(maxStack,stack.length);trace.push([at,i.op+(i.arg===undefined?'':' '+i.arg),'pilha=['+stack+']']);
  }
  if(stack.length)throw new Error('pilha não vazia ao terminar');return {output,trace,steps,maxStack};
}
function allocate(code,k){
  bounded(k,1,4,'registradores');if(code.some(i=>['jump','jz','label'].includes(i.op)))throw new Error('alocador deste capítulo aceita apenas um bloco sem desvios');
  const intervals=new Map();
  code.forEach((i,p)=>{for(const name of [i.dst,i.a,i.b].filter(x=>x!==undefined)){if(!intervals.has(name))intervals.set(name,{name,start:p,end:p});intervals.get(name).end=p;}});
  const active=[],locations=new Map(),trace=[];let slots=0;
  for(const item of [...intervals.values()].sort((a,b)=>a.start-b.start||a.name.localeCompare(b.name))){
    for(let i=active.length-1;i>=0;i--)if(active[i].end<item.start)active.splice(i,1);
    const used=new Set(active.map(x=>locations.get(x.name))),free=Array.from({length:k},(_,i)=>'R'+i).find(r=>!used.has(r));
    const location=free??'S'+slots++;locations.set(item.name,location);if(free)active.push(item);
    trace.push([item.name,'['+item.start+','+item.end+']',location+(free?'':' (spill)')]);
  }
  return {locations:Object.fromEntries(locations),intervals:[...intervals.values()],slots,trace};
}
function runAllocated(code,k){
  const allocation=allocate(code,k),memory=new Map(),output=[];let loads=0,stores=0;
  const location=name=>allocation.locations[name],read=name=>{const at=location(name);if(!memory.has(at))throw new Error('localização indefinida '+name);if(at[0]==='S')loads++;return memory.get(at);};
  for(const i of code){let value;if(i.op==='print'){output.push(read(i.a));continue;}if(i.op==='const')value=i.value;else if(i.op==='copy')value=read(i.a);else value=C.operation(i.op,read(i.a),i.b===undefined?undefined:read(i.b),i.at);const at=location(i.dst);memory.set(at,value);if(at[0]==='S')stores++;}
  return {...allocation,output,loads,stores};
}
function abi(a,b,c,preserve){
  for(const [name,v] of Object.entries({a,b,c}))bounded(v,-100,100,name);
  const saved=41,callee=a+b+c,after=preserve?saved:7;
  return {value:callee+after,expected:callee+saved,trace:[['caller','R0='+a+', R1='+b,'argumento extra na pilha: '+c],['caller','temporário vivo R2=41',preserve?'salvar R2 na pilha':'não salvar R2'],['callee','FP, endereço de retorno, locais','R2 é caller-saved; sobrescrito por 7'],['retorno','R0='+callee,preserve?'restaurar R2=41':'R2=7'],['caller','R0+R2',String(callee+after)]]};
}
function objectFile(text,name='módulo'){
  if(typeof text!=='string'||text.length>1000)throw new Error('objeto textual limitado a 1000 caracteres');
  const words=[],symbols=Object.create(null),relocations=[],exports=[];
  const lines=text.split(/[;\n]/).map(x=>x.trim()).filter(Boolean);
  for(const line of lines){
    let m;
    if((m=/^export\s+([A-Za-z_]\w*)$/.exec(line))){exports.push(m[1]);continue;}
    if((m=/^([A-Za-z_]\w*):$/.exec(line))){if(Object.hasOwn(symbols,m[1]))throw new Error('símbolo local duplicado '+m[1]);symbols[m[1]]=words.length;continue;}
    if((m=/^word\s+(-?\d+)$/.exec(line))){words.push(bounded(Number(m[1]),-100000,100000,'word'));continue;}
    if((m=/^addr\s+([A-Za-z_]\w*)(?:\s*([+-])\s*(\d+))?$/.exec(line))){relocations.push({offset:words.length,symbol:m[1],addend:bounded((m[2]==='-'?-1:1)*Number(m[3]||0),-100000,100000,'addend')});words.push(0);continue;}
    throw new Error('diretiva desconhecida: '+line);
  }
  for(const s of exports)if(!Object.hasOwn(symbols,s))throw new Error('export sem definição '+s);
  if(new Set(exports).size!==exports.length)throw new Error('export repetido');
  return {name,words,symbols,relocations,exports};
}
function link(objects,base=100){
  bounded(base,0,10000,'base');const layout=[],globals=new Map();let next=base;
  for(const obj of objects){const item={object:obj,base:next};layout.push(item);for(const s of obj.exports){if(globals.has(s))throw new Error('definição global duplicada '+s);globals.set(s,next+obj.symbols[s]);}next+=obj.words.length;}
  const words=[],patches=[];
  for(const {object:obj,base:at} of layout){const image=[...obj.words];for(const r of obj.relocations){const value=Object.hasOwn(obj.symbols,r.symbol)?at+obj.symbols[r.symbol]:globals.get(r.symbol);if(value===undefined)throw new Error('símbolo não resolvido '+r.symbol);image[r.offset]=bounded(value+r.addend,-1000000,1000000,'endereço relocado');patches.push([obj.name+':'+r.offset,r.symbol+(r.addend?' '+r.addend:''),String(value+r.addend)]);}words.push(...image);}
  return {base,words,globals:Object.fromEntries(globals),patches,layout:layout.map(x=>[x.object.name,x.base,x.object.words.length])};
}
function dynamicLoad(base,version,policy){
  bounded(base,0,10000,'base');if(!['v1','v2','incompatible'].includes(version))throw new Error('versão inválida');if(!['eager','lazy'].includes(policy))throw new Error('política inválida');
  const trace=[['mapear','biblioteca '+version,'base='+base],['resolver',policy==='eager'?'antes de executar':'na primeira chamada','símbolo soma@INT2']];
  if(version==='incompatible'){trace.push(['erro de contrato','soma@INT2 ausente','nome semelhante não garante ABI']);return {trace,error:'símbolo/versão incompatível',output:null};}
  const address=base+(version==='v1'?4:12),table={soma:address},output=7;
  trace.push(['relocar entrada indireta','soma → '+address,'endereço muda; contrato soma(int,int) permanece'],['chamar','soma(3,4)',String(output)]);
  return {trace,address,table,output,error:null};
}
const api={bounded,callFrames,hoist,stackCode,runStack,allocate,runAllocated,abi,objectFile,link,dynamicLoad};
root.CompilerMachines=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
