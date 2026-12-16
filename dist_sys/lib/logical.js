(function(root){
'use strict';
const ids=['a','b','c','d','e','f'];
function inspect({messageA=true,messageB=false,left='c',right='f'}={}){
 if(typeof messageA!=='boolean'||typeof messageB!=='boolean'||!ids.includes(left)||!ids.includes(right))throw new RangeError('Entrada inválida');
 const events=ids.map((id,i)=>({id,process:i%2===0?0:1,parents:i>=2?[ids[i-2]]:[]}));
 if(messageA)events[3].parents.push('a');if(messageB)events[4].parents.push('b');
 const byId={};
 for(const e of events){
  const parents=e.parents.map(id=>byId[id]);
  e.lamport=1+Math.max(0,...parents.map(p=>p.lamport));
  e.vector=[0,1].map(i=>Math.max(0,...parents.map(p=>p.vector[i])));e.vector[e.process]++;
  e.ancestors=[...new Set(parents.flatMap(p=>[p.id,...p.ancestors]))];byId[e.id]=e;
 }
 const x=byId[left],y=byId[right];
 const relation=left===right?'mesmo evento':y.ancestors.includes(left)?'antes':x.ancestors.includes(right)?'depois':'concorrentes';
 return {events,relation,x,y};
}
function lamport(state){const r=inspect(state);return {...r,rows:[...r.events.map(e=>[e.id.toUpperCase(),e.process===0?'Processo A':'Processo B','L='+e.lamport,'Predecessores: '+(e.parents.join(', ')||'nenhum')]),['Par consultado',r.x.id+' / '+r.y.id,'L='+r.x.lamport+' / '+r.y.lamport,'Relação pelo grafo: '+r.relation],['Regra','Causa implica L menor','L menor não prova causa','Empate não ocorre entre eventos causalmente relacionados']]};}
function vectors(state){const r=inspect(state);const le=(a,b)=>a.every((v,i)=>v<=b[i]);const same=r.x.id===r.y.id;
 const comparison=same?'mesmo evento':le(r.x.vector,r.y.vector)?'antes':le(r.y.vector,r.x.vector)?'depois':'concorrentes';
 return {...r,comparison,rows:[...r.events.map(e=>[e.id.toUpperCase(),e.process===0?'Processo A':'Processo B','V=['+e.vector.join(', ')+']','Predecessores: '+(e.parents.join(', ')||'nenhum')]),['Par consultado',r.x.id+' / '+r.y.id,'Comparação vetorial: '+comparison,'Relação pelo grafo: '+r.relation],['Regra','Comparação componente a componente','≤ em todos e < em algum: antes','Incomparáveis: concorrência causal, não simultaneidade física']]};}
const api={inspect,lamport,vectors};root.DistributedLogical=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
