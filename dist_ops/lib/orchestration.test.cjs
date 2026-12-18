const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('./orchestration.js');
const bits=[false,true];
test('Reconciliação: contagem, quota, observação e identidades por matriz completa',()=>{
 for(let desired=1;desired<=4;desired++)for(let quota=1;quota<=4;quota++)for(const controller of bits)for(const reachable of bits){
  const r=M.reconcile({desired,quota,controller,reachable}),expected=controller&&reachable?Math.min(desired,quota):1;
  assert.equal(r.instances.length,expected);assert.equal(r.converged,expected===desired);assert.equal(r.instances[0].id,'A');
  assert.deepEqual(r.instances.slice(1),Array.from({length:expected-1},(_,i)=>({id:'N'+(i+1),cache:'vazio'})));
  assert.equal(new Set(r.instances.map(x=>x.id)).size,r.instances.length);assert.ok(!r.instances.some(x=>x.id==='B'||x.cache==='cache-B'));
  assert.equal(r.events.length,6);assert.deepEqual(r.events[0].ids,['A','B']);assert.deepEqual(r.events[1].ids,['A']);
  assert.equal(r.events.filter(e=>e.action.startsWith('criar')).length,expected-1);
  for(const e of r.events.slice(2))assert.equal(e.ids.length,Math.min(expected,1+e.pass));
 }
});
test('Reconciliação: depois de atender intenção, passagens restantes não criam duplicatas',()=>{
 const r=M.reconcile({desired:2,quota:4});assert.deepEqual(r.events.slice(2).map(e=>e.action),['criar N1','nenhuma mudança: contagem atendida','nenhuma mudança: contagem atendida','nenhuma mudança: contagem atendida']);
 assert.equal(M.reconcile({quota:2}).converged,false);assert.equal(M.reconcile({controller:false}).instances.length,1);
});
test('Pods: capacidade por recurso no mesmo nó, first-fit e conservação dos saldos',()=>{
 for(let replicas=1;replicas<=5;replicas++)for(const cpu of ['400','700'])for(const memory of ['384','640'])for(const sidecar of bits)for(const pin of bits){
  const c=Number(cpu)+(sidecar?100:0),m=Number(memory)+(sidecar?128:0),slots=Math.min(Math.floor(1000/c),Math.floor(1024/m)),availableNodes=pin?1:2;
  const r=M.placement({replicas,cpu,memory,sidecar,pin});assert.deepEqual(r.request,{cpu:c,memory:m});
  assert.equal(r.pending,Math.max(0,replicas-slots*availableNodes));
  assert.deepEqual(r.pods.map((p)=>p.node),Array.from({length:replicas},(_,i)=>i>=slots*availableNodes?null:i<slots?'A':'B'));
  for(const n of r.nodes){const assigned=r.pods.filter(p=>p.node===n.id);assert.equal(n.cpu,1000-assigned.length*c);assert.equal(n.memory,1024-assigned.length*m);assert.ok(n.cpu>=0&&n.memory>=0);assert.deepEqual(n.pods,assigned.map(p=>p.id));}
 }
});
test('Pods: exemplos explícitos distinguem restrição, CPU e memória',()=>{
 assert.deepEqual(M.placement().pods.map(p=>p.node),['A','A','B']);
 assert.deepEqual(M.placement({pin:true}).nodes.map(n=>[n.cpu,n.memory]),[[0,0],[1000,1024]]);
 assert.deepEqual(M.placement({cpu:'700'}).nodes.map(n=>[n.cpu,n.memory]),[[200,512],[200,512]]);
 assert.deepEqual(M.placement({memory:'640'}).nodes.map(n=>[n.cpu,n.memory]),[[500,256],[500,256]]);
});
test('Service: todas as combinações preservam seleção e primeiro bloqueio do caminho',()=>{
 for(const dns of bits)for(const selector of ['estoque','estque'])for(const target of ['8080','9090'])for(const ready of bits)for(const allow of bits){
  const r=M.service({dns,selector,target,ready,allow});assert.deepEqual(r.selected.map(p=>p.id),selector==='estoque'?['P1','P2']:[]);
  assert.deepEqual(r.endpoints.map(p=>p.id),selector==='estoque'&&ready?['P1']:[]);
  const route=[['dns',dns],['endpoints',selector==='estoque'&&ready],['policy',allow],['listener',target==='8080']];
  const first=route.find(([,ok])=>!ok);assert.equal(r.stage,first?first[0]:'delivered');assert.equal(r.delivered,route.every(([,ok])=>ok));
 }
});
// Busca independente: explora todas as ações permitidas, sem a preferência serial do modelo.
function canFinish(surge,unavailable,capacity,healthy){
 const todo=[[3,0,0]],seen=new Set();
 while(todo.length){const [old,good,pending]=todo.pop(),key=[old,good,pending].join('/');if(seen.has(key))continue;seen.add(key);
  if(old===0&&good===3)return true;
  const total=old+good+pending,ready=old+good;
  if(healthy&&pending)todo.push([old,good+pending,0]);
  if(good+pending<3&&total<3+surge&&total<capacity)todo.push([old,good,pending+1]);
  if(old&&ready-1>=3-unavailable)todo.push([old-1,good,pending]);
 }
 return false;
}
test('Rollout: término contra busca de estados e invariantes em todas as agendas',()=>{
 for(const strategy of ['surge','replace','parallel'])for(const capacity of ['3','4','5'])for(const healthy of bits)for(const compatible of bits){
  const r=M.rolling({strategy,capacity,healthy,compatible}),surge=strategy==='replace'?0:1,unavailable=strategy==='surge'?0:1;
  assert.equal(r.complete,canFinish(surge,unavailable,Number(capacity),healthy));assert.equal(r.businessCorrect,r.complete&&compatible);assert.equal(r.blocked,!r.complete);
  for(const e of r.events){assert.equal(e.total,e.old+e.new);assert.ok(e.total<=Number(capacity));assert.ok(e.total<=3+surge);assert.ok(e.ready>=3-unavailable);assert.ok(e.ready<=e.total);}
  if(r.complete){assert.equal(r.old,0);assert.equal(r.newPods.length,3);assert.ok(r.newPods.every(p=>p.ready));}
 }
});
test('Rollout: cenários de bloqueio e queda de disponibilidade com evidência concreta',()=>{
 const stalled=M.rolling({capacity:'3'});assert.equal(stalled.complete,false);assert.deepEqual([stalled.old,stalled.newPods.length],[3,0]);
 const bad=M.rolling({strategy:'replace',capacity:'3',healthy:false});assert.deepEqual([bad.old,bad.newPods.length,bad.newPods.filter(p=>p.ready).length],[2,1,0]);
 const good=M.rolling();assert.equal(Math.min(...good.events.map(e=>e.ready)),3);
 const reduced=M.rolling({strategy:'replace',capacity:'3'});assert.equal(reduced.complete,true);assert.equal(Math.min(...reduced.events.map(e=>e.ready)),2);
 const incompatible=M.rolling({compatible:false});assert.equal(incompatible.complete,true);assert.equal(incompatible.businessCorrect,false);
});
test('Validação e isolamento: recusar entradas inválidas; não compartilhar resultados',()=>{
 for(const [fn,input] of [['reconcile',{desired:0}],['reconcile',{quota:1.5}],['reconcile',{desired:true}],['placement',{replicas:''}],['placement',{cpu:400}],['placement',{memory:'100'}],['service',{target:'80'}],['service',{ready:1}],['rolling',{strategy:'both-zero'}],['rolling',{capacity:4}]])assert.throws(()=>M[fn](input));
 for(const fn of Object.keys(M)){const state=Object.freeze({}),a=M[fn](state),b=M[fn](state);a.rows[0][0]='mutado';assert.notEqual(b.rows[0][0],'mutado');assert.notEqual(M[fn]().rows[0][0],'mutado');}
});
