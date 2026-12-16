(function(root){
'use strict';
function n(v,key,min,max){if(!Number.isInteger(v)||v<min||v>max)throw new RangeError(key+' inválido');return v;}
function bool(v){if(typeof v!=='boolean')throw new RangeError('Esperado booleano');return v;}
function pick(v,values){if(!values.includes(v))throw new RangeError('Opção inválida');return v;}
function combinations(size){const out=[];for(let mask=0;mask<32;mask++){const set=Array.from({length:5},(_,i)=>i).filter(i=>mask&(1<<i));if(set.length===size)out.push(set);}return out;}
function quorum({writes=3,reads=3,writeStart=0,readStart=2,mode='complete'}={}){
 n(writes,'writes',1,5);n(reads,'reads',1,5);n(writeStart,'writeStart',0,4);n(readStart,'readStart',0,4);pick(mode,['complete','partial']);
 const choose=(size,start)=>Array.from({length:size},(_,i)=>(start+i)%5);
 const w=mode==='partial'?[0]:choose(writes,writeStart),r=mode==='partial'?choose(reads,0):choose(reads,readStart),r2=choose(reads,1);
 const state=Array.from({length:5},(_,i)=>w.includes(i)?1:0),intersection=r.filter(i=>w.includes(i));
 const first=Math.max(...r.map(i=>state[i])),second=Math.max(...r2.map(i=>state[i]));
 const minIntersection=Math.min(...combinations(writes).flatMap(a=>combinations(reads).map(b=>a.filter(i=>b.includes(i)).length)));
 const names=a=>a.map(i=>'ABCDE'[i]).join(', ');
 return {w,r,r2,state,intersection,first,second,minIntersection,guaranteed:writes+reads>5,confirmed:w.length>=writes,rows:[
 ['Geometria','N=5, W='+writes+', R='+reads,'Interseção mínima entre conjuntos completos: '+minIntersection,'W+R>N assegura interseção no conjunto fixo'],
 ['Escrita x=1','Persistiu em '+names(w),w.length>=writes?'Atingiu W: confirmada':'Não atingiu W: permanece incompleta','Demais nós ainda têm x=0'],
 ['Leitura 1',names(r),'Retorna maior versão: '+first,'Interseção efetiva: '+(names(intersection)||'vazia')],
 ...(mode==='partial'?[['Leitura 2 posterior',names(r2),'Retorna maior versão: '+second,second<first?'Regressão: sem write-back na leitura':'Sem regressão neste par']]:[]),
 ['Condições','W+R>5: '+(writes+reads>5?'sim':'não'),'2W>5: '+(2*writes>5?'sim':'não'),'Nós fixos, versões 0/1, sem sloppy quorum'],
 ['Limite','Interseção não é algoritmo de atomicidade','Leituras aqui não reparam nem propagam','Escrita parcial pode ficar visível sem estar confirmada']
 ]};
}
function versionRelation(a,b){const le=(x,y)=>x.every((v,i)=>v<=y[i]);return le(a,b)?(le(b,a)?'igual':'antes'):le(b,a)?'depois':'concorrentes';}
function versions({fresh=false,policy='siblings',clockA=20,clockB=10}={}){
 bool(fresh);pick(policy,['siblings','rank','merge']);n(clockA,'clockA',0,30);n(clockB,'clockB',0,30);
 const a={id:'A',vector:[2,0],items:['leite','maçã'],clock:clockA};
 const b={id:'B',vector:fresh?[2,1]:[1,1],items:fresh?['leite','maçã','pera']:['leite','pera'],clock:clockB};
 const relation=versionRelation(a.vector,b.vector),frontier=fresh?[b]:[a,b];
 let resolved;
 if(policy==='merge')resolved=[{id:'M',vector:[3,1],items:[...new Set(frontier.flatMap(v=>v.items))].sort(),clock:null}];
 else if(policy==='rank')resolved=[[...frontier].sort((x,y)=>y.clock-x.clock||y.id.localeCompare(x.id))[0]];
 else resolved=frontier;
 return {a,b,relation,frontier,resolved,rows:[
 ['Contexto','Base leite: [1,0]',fresh?'B leu a versão A antes de editar':'B editou a base antiga, sem ler A','Contexto causal não é hora de parede'],
 ['Versão A','['+a.vector.join(', ')+']',a.items.join(', '),'Leitura física fictícia '+clockA],
 ['Versão B','['+b.vector.join(', ')+']',b.items.join(', '),'Leitura física fictícia '+clockB],
 ['Comparação','A em relação a B: '+relation,'Fronteira: '+frontier.map(v=>v.id).join(', '),'Descarta somente versões causalmente dominadas'],
 ...resolved.map(v=>['Resultado '+v.id,'['+v.vector.join(', ')+']',v.items.join(', '),policy==='rank'?'Maior relógio na fronteira; empate B vence A':policy==='merge'?'União de adições + novo evento em A':'Siblings preservados para decisão posterior']),
 ['Limite','Rank físico não prova atualização mais recente','Merge de união vale para adições deste exemplo','Remoção e intenção de negócio exigem outra regra']
 ]};
}
function repair({rounds=2,budget=3,topology='ring',duplicate=false}={}){
 n(rounds,'rounds',0,6);n(budget,'budget',1,3);pick(topology,['ring','partition']);bool(duplicate);
 let states=[new Set(['a','b','c']),new Set(['d']),new Set(['e'])];
 const links=topology==='ring'?[[0,1],[1,2],[2,0]]:[[0,1],[1,0]];
 const trace=[];let sent=0;
 for(let round=1;round<=rounds;round++){
  const before=states.map(s=>new Set(s)),next=states.map(s=>new Set(s));
  for(const [from,to]of links){const updates=[...before[from]].filter(k=>!before[to].has(k)).sort().slice(0,budget);
   for(let copy=0;copy<(duplicate?2:1);copy++)for(const key of updates){next[to].add(key);sent++;}
   trace.push({round,from,to,updates:[...updates]});
  }
  states=next;
 }
 const arrays=states.map(s=>[...s].sort()),converged=arrays.every(a=>a.join(',')===arrays[0].join(','));
 return {states:arrays,trace,sent,converged,rows:[
 ['Inicial','A={a,b,c}; B={d}; C={e}','Cinco atualizações imutáveis, sem novas escritas','Reconectar só permite comunicação, não copia dados sozinho'],
 ...trace.map(t=>['Rodada '+t.round,'ABC'[t.from]+' → '+'ABC'[t.to],t.updates.join(', ')||'Nada faltando','Até '+budget+' registros ausentes no snapshot inicial da rodada']),
 ...arrays.map((a,i)=>['Estado final','ABC'[i],a.join(', '),'União não remove atualizações já conhecidas']),
 ['Resumo',converged?'Réplicas convergiram':'Ainda há divergência',sent+' registros transmitidos, incluindo cópias','Partição isola C; anel permite propagação em rodadas suficientes'],
 ['Limite','Reconciliação por conjuntos, sem árvore de Merkle','Sem exclusão, tombstone, perda de estado ou tamanho em bytes','Troca usa snapshots simultâneos por rodada']
 ]};
}
function join(a,b){
 for(const v of [a,b])if(!Array.isArray(v)||v.length!==2||v.some(x=>!Number.isInteger(x)||x<0||x>1000))throw new RangeError('Vetor de contador inválido');
 return a.map((v,i)=>Math.max(v,b[i]));
}
function counter({incA=3,incB=2,copies=2,rule='max',limit=4}={}){
 n(incA,'incA',0,10);n(incB,'incB',0,10);n(copies,'copies',1,3);n(limit,'limit',0,20);pick(rule,['max','sum']);
 const messages=Array.from({length:copies},()=>[[incA,0],[0,incB]]).flat();
 const merge=rule==='max'?join:(a,b)=>a.map((x,i)=>x+b[i]);
 const run=msgs=>msgs.reduce(merge,[0,0]);const x=run(messages),y=run([...messages].reverse());
 const total=x[0]+x[1],expected=incA+incB;
 return {x,y,total,expected,localFit:incA<=limit&&incB<=limit,within:total<=limit,rows:[
 ['Origens','A=['+incA+',0]; B=[0,'+incB+']',expected+' incrementos únicos','Cada origem incrementa só sua componente'],
 ['Mensagens',copies+' cópia(s) de cada snapshot','X: A,B repetido; Y: ordem inversa','Estados completos, não deltas de incremento'],
 ['Receptor X','['+x.join(', ')+']','Consulta soma = '+total,rule==='max'?'Merge por máximo componente a componente':'Soma de snapshots pode recontar eventos'],
 ['Receptor Y','['+y.join(', ')+']','Consulta soma = '+(y[0]+y[1]),'Igualdade de receptores não basta para preservar contagem'],
 ['Invariante de negócio','Limite global hipotético '+limit,'Cada origem cabe: '+(incA<=limit&&incB<=limit?'sim':'não')+'; total cabe: '+(total<=limit?'sim':'não'),'Convergência não garante teto global sem coordenação'],
 ['Limite','G-Counter baseado em estado: somente incremento','Máximo é associativo, comutativo e idempotente','IDs fixos, sem reinício/perda de componente; entrega eventual assumida']
 ]};
}
const api={quorum,versions,repair,join,counter};root.DistributedConvergence=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
