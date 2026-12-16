const {test}=require('node:test'),assert=require('node:assert/strict');
const M=require('./convergence.js'),{check}=require('./consistency.js');
test('Quóruns: limite de interseção e todos os conjuntos circulares completos',()=>{
 for(let writes=1;writes<=5;writes++)for(let reads=1;reads<=5;reads++){
  let worst=5;
  for(let writeStart=0;writeStart<5;writeStart++)for(let readStart=0;readStart<5;readStart++){
   const r=M.quorum({writes,reads,writeStart,readStart});
   const intersection=r.w.filter(x=>r.r.includes(x));
   assert.deepEqual([...r.intersection].sort(),[...intersection].sort());assert.equal(r.first,intersection.length?1:0);
   assert.equal(r.minIntersection,Math.max(0,writes+reads-5));assert.ok(intersection.length>=r.minIntersection);
   assert.equal(r.guaranteed,writes+reads>5);assert.equal(r.confirmed,true);worst=Math.min(worst,intersection.length);
  }
  assert.equal(worst,Math.max(0,writes+reads-5));
 }
});
test('Interseção não impede regressão na presença de escrita parcial sem protocolo adicional',()=>{
 const r=M.quorum({mode:'partial'});assert.equal(r.guaranteed,true);assert.equal(r.confirmed,false);assert.equal(r.first,1);assert.equal(r.second,0);
 const trace=[{id:'w',client:'A',key:'x',kind:'write',value:1,start:0,end:10},{id:'r1',client:'B',key:'x',kind:'read',value:1,start:2,end:3},{id:'r2',client:'B',key:'x',kind:'read',value:0,start:4,end:5}];
 assert.equal(check(trace).valid,false);
 // Terminar a escrita após as duas leituras ainda não permite ordená-la para explicar 1 e depois 0.
 assert.equal(M.quorum({mode:'partial',reads:5}).second,1);
 assert.equal(M.quorum({mode:'partial',writes:1}).confirmed,true);
});
test('Versões: fronteira causal vem antes do rank; merge preserva adições',()=>{
 for(const fresh of [false,true])for(const policy of ['siblings','rank','merge'])for(const clockA of [0,10,30])for(const clockB of [0,10,30]){
  const r=M.versions({fresh,policy,clockA,clockB});
  assert.equal(r.relation,fresh?'antes':'concorrentes');assert.equal(r.frontier.length,fresh?1:2);
  if(fresh&&policy!=='merge')assert.equal(r.resolved[0].id,'B');
  if(!fresh&&policy==='rank')assert.equal(r.resolved[0].id,clockA>clockB?'A':'B');
  if(policy==='merge'){assert.deepEqual(r.resolved[0].items,['leite','maçã','pera']);assert.deepEqual(r.resolved[0].vector,[3,1]);}
 }
 const siblings=M.versions();assert.deepEqual(siblings.frontier.map(v=>v.vector),[[2,0],[1,1]]);
 assert.deepEqual(M.versions({policy:'rank'}).resolved[0].items,['leite','maçã']);
});
test('Reparo sem gargalo: cada atualização segue distância no grafo por rodada',()=>{
 const initial=[['a','b','c'],['d'],['e']];
 for(const topology of ['ring','partition'])for(let rounds=0;rounds<=6;rounds++){
  const edges=topology==='ring'?[[0,1],[1,2],[2,0]]:[[0,1],[1,0]];
  // Referência por caminho mínimo de cada origem, sem replicar merge de snapshots.
  const dist=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>i===j?0:Infinity));
  for(const [a,b]of edges)dist[a][b]=1;
  for(let k=0;k<3;k++)for(let i=0;i<3;i++)for(let j=0;j<3;j++)dist[i][j]=Math.min(dist[i][j],dist[i][k]+dist[k][j]);
  const expected=[0,1,2].map(to=>initial.flatMap((items,from)=>dist[from][to]<=rounds?items:[]).sort());
  assert.deepEqual(M.repair({rounds,topology}).states,expected);
 }
});
test('Reparo limitado: monotonicidade, convergência, isolamento e cópias',()=>{
 for(const topology of ['ring','partition'])for(const budget of [1,2,3]){
  let previous=M.repair({rounds:0,topology,budget}).states;
  for(let rounds=1;rounds<=6;rounds++){
   const r=M.repair({rounds,topology,budget}),duplicate=M.repair({rounds,topology,budget,duplicate:true});
   previous.forEach((p,i)=>p.forEach(key=>assert.ok(r.states[i].includes(key))));previous=r.states;
   assert.deepEqual(duplicate.states,r.states);assert.equal(duplicate.sent,2*r.sent);
   for(const t of r.trace)assert.ok(t.updates.length<=budget);
   if(topology==='partition'){assert.deepEqual(r.states[2],['e']);assert.equal(r.converged,false);}else if(rounds>=4)assert.equal(r.converged,true);
  }
 }
 assert.deepEqual(M.repair({rounds:1}).states,[['a','b','c','e'],['a','b','c','d'],['d','e']]);
 assert.equal(M.repair({budget:1,rounds:3}).converged,false);assert.equal(M.repair({budget:1,rounds:4}).converged,true);
});
test('Join do G-Counter: associatividade, comutatividade, idempotência e inflação',()=>{
 const states=[];for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)states.push([a,b]);
 for(const a of states){assert.deepEqual(M.join(a,a),a);for(const b of states){const joined=M.join(a,b);assert.deepEqual(joined,M.join(b,a));assert.ok(joined.every((x,i)=>x>=a[i]&&x>=b[i]));for(const c of states)assert.deepEqual(M.join(M.join(a,b),c),M.join(a,M.join(b,c)));}}
});
test('Snapshots repetidos preservam eventos únicos só com merge idempotente; teto é outra propriedade',()=>{
 for(let incA=0;incA<=10;incA++)for(let incB=0;incB<=10;incB++)for(let copies=1;copies<=3;copies++){
  const unique=new Set([...Array.from({length:incA},(_,i)=>'A'+i),...Array.from({length:incB},(_,i)=>'B'+i)]);
  const r=M.counter({incA,incB,copies});assert.equal(r.total,unique.size);assert.deepEqual(r.x,r.y);assert.deepEqual(r.x,[incA,incB]);
  const broken=M.counter({incA,incB,copies,rule:'sum'});assert.equal(broken.total,copies*unique.size);assert.deepEqual(broken.x,broken.y);
 }
 const cap=M.counter({incA:4,incB:4,limit:5});assert.equal(cap.localFit,true);assert.equal(cap.within,false);assert.equal(cap.total,8);
});
test('Validação de campos e isolamento dos resultados',()=>{
 for(const [fn,bad]of [[M.quorum,{writes:0}],[M.quorum,{reads:6}],[M.quorum,{writeStart:5}],[M.quorum,{mode:'sloppy'}],[M.versions,{fresh:1}],[M.versions,{clockA:31}],[M.versions,{policy:'other'}],[M.repair,{rounds:7}],[M.repair,{budget:0}],[M.repair,{topology:'other'}],[M.repair,{duplicate:'true'}],[M.counter,{incA:-1}],[M.counter,{copies:4}],[M.counter,{rule:'other'}],[M.counter,{limit:21}]])assert.throws(()=>fn(bad),RangeError);
 for(const v of [[1],[-1,0],[1001,0],[1,'0']])assert.throws(()=>M.join(v,[0,0]),RangeError);
 const r=M.versions();r.a.vector[0]=99;assert.equal(M.versions().a.vector[0],2);
 const a=[1,2],b=[3,0];const c=M.join(a,b);c[0]=99;assert.deepEqual(a,[1,2]);assert.deepEqual(b,[3,0]);
});
