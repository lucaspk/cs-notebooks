(function(root){
'use strict';
function integer(v,name,min,max){if(!Number.isInteger(v)||v<min||v>max)throw new RangeError(name+' inválido');return v;}
function flag(v){if(typeof v!=='boolean')throw new RangeError('Esperado booleano');return v;}
function option(v,choices){if(!choices.includes(v))throw new RangeError('Opção inválida');return v;}
// Histórico completo de operações sobre registradores inicialmente zero.
function check(history,contract='linear'){
 option(contract,['linear','sequential']);
 if(!Array.isArray(history)||history.length<1||history.length>8)throw new RangeError('Histórico exige 1–8 operações');
 const ids=new Set();
 const ops=history.map(op=>{
  if(!op||typeof op.id!=='string'||!op.id||ids.has(op.id)||typeof op.client!=='string'||!op.client||!['x','y'].includes(op.key)||!['write','read'].includes(op.kind))throw new RangeError('Operação inválida');
  ids.add(op.id);integer(op.start,'start',0,100);integer(op.end,'end',1,101);integer(op.value,'value',0,2);if(op.end<=op.start)throw new RangeError('Intervalo vazio');return {...op};
 });
 for(const a of ops)for(const b of ops)if(a!==b&&a.client===b.client&&a.start<b.end&&b.start<a.end)throw new RangeError('Cliente deve ser sequencial');
 const edges=[];
 for(const a of ops)for(const b of ops)if(a!==b&&a.end<=b.start&&(contract==='linear'||a.client===b.client))edges.push([a.id,b.id]);
 let explored=0;
 function visit(prefix,remaining,state){
  explored++;
  if(!remaining.length)return prefix;
  for(const op of remaining){
   if(edges.some(([from,to])=>to===op.id&&!prefix.includes(from)))continue;
   if(op.kind==='read'&&state[op.key]!==op.value)continue;
   const next=op.kind==='write'?{...state,[op.key]:op.value}:state;
   const witness=visit([...prefix,op.id],remaining.filter(x=>x!==op),next);if(witness)return witness;
  }
  return null;
 }
 const witness=visit([],ops,{x:0,y:0});return {valid:witness!==null,witness,edges,ops,explored};
}
function historyRows(r,label){return [...r.ops.map(o=>[o.id+' / '+o.client,(o.kind==='write'?'W':'R')+'('+o.key+')='+o.value,'['+o.start+', '+o.end+'] ms','Invocação e resposta completas']),['Contrato',label,r.valid?'Compatível neste histórico':'Nenhuma ordem legal encontrada','Estado inicial x=y=0'],['Ordem testemunha',r.witness?r.witness.join(' → '):'inexistente','Restrições: '+(r.edges.map(e=>e.join(' → ')).join('; ')||'nenhuma'),'Uma leitura retorna a última escrita na ordem escolhida']];}
function linear({overlap=false,read=0}={}){
 flag(overlap);integer(read,'read',0,1);
 const r=check([{id:'w',client:'A',key:'x',kind:'write',value:1,start:0,end:4},{id:'r',client:'B',key:'x',kind:'read',value:read,start:overlap?2:5,end:6}]);
 return {...r,rows:historyRows(r,'Linearizabilidade')};
}
function sequential({scenario='cross-client',readA=0,readB=0}={}){
 option(scenario,['cross-client','same-client','two-registers']);integer(readA,'readA',0,1);integer(readB,'readB',0,1);
 const ops=scenario==='two-registers'?[
 {id:'ax',client:'A',key:'x',kind:'write',value:1,start:0,end:1},
 {id:'by',client:'B',key:'y',kind:'write',value:1,start:0,end:1},
 {id:'ay',client:'A',key:'y',kind:'read',value:readA,start:2,end:3},
 {id:'bx',client:'B',key:'x',kind:'read',value:readB,start:2,end:3}
 ]:[{id:'w',client:'A',key:'x',kind:'write',value:1,start:0,end:2},{id:'r',client:scenario==='same-client'?'A':'B',key:'x',kind:'read',value:readA,start:3,end:4}];
 const r=check(ops,'sequential'),strict=check(ops,'linear');
 return {...r,linear:strict.valid,rows:[...historyRows(r,'Consistência sequencial'),['Comparação','Linearizabilidade',strict.valid?'Compatível':'Incompatível','Sequencial preserva ordem por cliente; linear também tempo real entre clientes']]};
}
function causal({post=8,reply=3,read=4,dependent=true,enforce=true}={}){
 integer(post,'post',1,20);integer(reply,'reply',1,20);integer(read,'read',0,30);flag(dependent);flag(enforce);
 // Dois objetos imutáveis já criados no prefixo de origem antes de disseminar t=0.
 const updates=[{id:'post',at:post,deps:[]},{id:'reply',at:reply,deps:dependent?['post']:[]}].sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id));
 const visible=new Set(),pending=[],trace=[];
 for(const update of updates){
  if(update.at>read)continue;pending.push(update);let changed=true;
  while(changed){changed=false;for(let i=0;i<pending.length;){const u=pending[i];if(!enforce||u.deps.every(d=>visible.has(d))){visible.add(u.id);trace.push({id:u.id,at:update.at,valid:!dependent||u.id!=='reply'||visible.has('post')});pending.splice(i,1);changed=true;}else i++;}}
 }
 const snapshotValid=!dependent||!visible.has('reply')||visible.has('post');
 const valid=trace.every(t=>t.valid);
 return {visible:[...visible],pending:pending.map(u=>u.id),valid,snapshotValid,trace,rows:[
 ['Origem',dependent?'Leu post e escreveu reply':'Escritas independentes',dependent?'post → reply':'Sem dependência entre objetos','Prefixo completo antes de disseminar'],
 ...updates.map(u=>[u.id,'Chegada '+u.at+' ms',u.at<=read?'Chegou até o corte':'Ainda não chegou','Dependências: '+(u.deps.join(', ')||'nenhuma')]),
 ...trace.map(t=>['Publicação '+t.at+' ms',t.id,'Visível na réplica',t.valid?'Causas presentes ao publicar':'Violação: causa ausente ao publicar']),
 ['Leitura em '+read+' ms','Visíveis: '+([...visible].join(', ')||'nenhum'),'Em espera: '+(pending.map(u=>u.id).join(', ')||'nenhum'),snapshotValid?'Estado atual contém as dependências':'Estado atual sem publicação base'],
 ['Histórico até o corte',valid?'Sem violação observada':'Houve exposição sem causa','Reparo posterior não apaga violação anterior','Verifica apenas este prefixo de duas criações']
 ]};
}
function eventual({heal=4,delay=3,horizon=5,permanent=false,policy='max'}={}){
 integer(heal,'heal',0,20);integer(delay,'delay',1,20);integer(horizon,'horizon',0,40);flag(permanent);option(policy,['max','arrival']);
 const delivery=permanent?null:heal+delay,exchanged=delivery!==null&&delivery<=horizon;
 // A guarda versão 1 (azul), B versão 2 (verde). A ordem é um rank fictício, não relógio.
 const a=exchanged?2:1,b=exchanged?(policy==='max'?2:1):2;
 const converged=a===b,conditions=!permanent&&policy==='max';
 return {a,b,delivery,exchanged,converged,conditions,rows:[
 ['Escritas locais','A: versão 1 azul; B: versão 2 verde','Nenhuma nova escrita após t=0','Conflito concorrente; rank total fictício'],
 ['Propagação',permanent?'Partição permanente':'Reconecta em '+heal+' ms',delivery===null?'Sem entrega':'Troca completa em '+delivery+' ms','Cada réplica envia sua escrita original'],
 ['Estado no corte '+horizon+' ms','A: v'+a+'; B: v'+b,converged?'Convergiram neste corte':'Divergem neste corte','Chegada no corte é processada antes de observar'],
 ['Regra',policy==='max'?'Maior rank conhecido':'Última chegada substitui estado','Condições de convergência neste modelo: '+(conditions?'satisfeitas':'não satisfeitas'),'Entrega eventual e resolução determinística comum'],
 ['Limite','Divergência finita não refuta sozinha eventualidade','Convergência não garante leitura recente ou ordem causal','Uma troca finita não valida sistema real']
 ]};
}
const api={check,linear,sequential,causal,eventual};root.DistributedConsistency=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
