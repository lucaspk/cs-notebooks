const {test}=require('node:test'),assert=require('node:assert/strict');
const M=require('./placement.js'),C=require('./consistency.js');
test('Partições: cobertura exclusiva, conservação de carga e fan-out por predicado',()=>{
 for(const shards of [1,2,3,4])for(const scheme of ['range','hash'])for(let hot=0;hot<12;hot++)for(const extra of [0,20,100]){
  const r=M.partition({shards,scheme,hot,extra});
  assert.deepEqual(r.records.map(x=>x.key),Array.from({length:12},(_,i)=>i));
  assert.equal(r.load.reduce((a,b)=>a+b,0),12+extra);
  for(const x of r.records){assert.ok(x.owner>=0&&x.owner<shards);assert.equal(x.requests,x.key===hot?1+extra:1);}
  // Independent interval lookup rather than arithmetic floor assignment.
  if(scheme==='range')for(const x of r.records){const owner=Array.from({length:shards},(_,i)=>i).find(i=>x.key>=Math.ceil(12*i/shards)&&x.key<Math.ceil(12*(i+1)/shards));assert.equal(x.owner,owner);}
 }
 for(const shards of [1,2,3,4])for(const scheme of ['range','hash'])for(let low=0;low<12;low++)for(let span=0;span<12;span++){
  const r=M.partition({shards,scheme,low,span});assert.ok(r.actual.every(i=>r.contacted.includes(i)));
  if(span===0||low===11)assert.equal(r.contacted.length,1);
  else if(scheme==='hash')assert.equal(r.contacted.length,shards);
 }
 assert.deepEqual(M.partition().load,[4,24,4]);assert.deepEqual(M.partition({scheme:'hash'}).load,[4,4,24]);
});
test('Anel: referência por distância circular, apenas D ganha chaves e custo do módulo',()=>{
 for(const layout of ['single','virtual']){
  const r=M.placement({layout});
  const nearest=(h,ts)=>ts.slice().sort((a,b)=>(a[1]-h+12)%12-(b[1]-h+12)%12)[0][0];
  for(const x of r.records){assert.equal(x.old,nearest(x.h,r.before));assert.equal(x.next,nearest(x.h,r.after));if(x.old!==x.next)assert.equal(x.next,'D');}
  assert.equal(r.load.reduce((a,b)=>a+b,0),12);
 }
 assert.deepEqual(M.placement().moved,[7,8]);assert.deepEqual(M.placement({layout:'virtual'}).moved,[3,9]);
 assert.deepEqual(M.placement().load,[4,4,2,2]);assert.deepEqual(M.placement({layout:'virtual'}).load,[4,4,2,2]);
 const mod=M.placement({scheme:'modulo'});assert.equal(mod.moved.length,9);assert.deepEqual(mod.records,M.placement({scheme:'modulo',layout:'virtual'}).records);
});
test('Migração: toda confirmação representada no dono seguro, snapshots e autoridade são independentes',()=>{
 for(let stage=0;stage<=5;stage++)for(const route of ['current','stale'])for(const late of [false,true]){
  const r=M.migration({stage,route,late});assert.equal(r.read,stage>=2?2:1);assert.equal(r.preserved,true);assert.equal(r.lateAccepted,false);
 }
 assert.equal(M.migration({catchup:false}).read,1);assert.equal(M.migration({catchup:false}).preserved,false);
 const stale=M.migration({fencing:false}),fresh=M.migration({fencing:false,route:'current'});
 assert.equal(stale.read,3);assert.equal(fresh.read,2);assert.equal(fresh.expected,3);assert.equal(fresh.preserved,false);
 const cleaned=M.migration({fencing:false,stage:5});assert.equal(cleaned.read,null);assert.equal(cleaned.expected,3);
 assert.equal(M.migration({stage:5}).read,2);
});
test('Migração: log independente de eventos confirma matriz de opções/etapas',()=>{
 for(let stage=0;stage<=5;stage++)for(const catchup of [false,true])for(const fencing of [false,true])for(const late of [false,true])for(const route of ['current','stale']){
  const events=[()=>{},s=>{s.B=s.A;},s=>{s.A=2;s.acks.push(2);},s=>{if(catchup)s.B=s.A;},s=>{s.owner='B';if(late&&!fencing){s.A=3;s.acks.push(3);}},s=>{delete s.A;}];
  const s={A:1,owner:'A',acks:[1]};events.slice(0,stage+1).forEach(e=>e(s));
  const r=M.migration({stage,catchup,fencing,late,route});
  const target=s.owner==='A'?'A':route==='current'||fencing?'B':'A';
  assert.equal(r.read,s[target]??null);assert.equal(r.expected,s.acks.at(-1));
 }
});
test('CAP: respostas completas comparadas ao verificador de histórico e violação persiste após reparo',()=>{
 for(const partition of [false,true])for(const policy of ['local','wait','error'])for(const permanent of [false,true])for(let heal=3;heal<=10;heal++)for(let horizon=2;horizon<=12;horizon++){
  const r=M.cap({partition,policy,permanent,heal,horizon});
  const history=[{id:'w',client:'A',kind:'write',key:'x',value:1,start:0,end:1}];
  if(r.completed)history.push({id:'r',client:'B',kind:'read',key:'x',value:r.value,start:2,end:r.end+1});
  assert.equal(C.check(history,'linear').valid,r.linearCompatible);
  if(!partition)assert.equal(r.value,1);
  if(partition&&policy==='wait'&&permanent){assert.equal(r.completed,false);assert.equal(r.eventualResponse,false);}
  if(partition&&policy==='wait'&&!permanent){assert.equal(r.eventualResponse,true);assert.equal(r.completed,horizon>=heal);}
  if(partition&&policy==='error'){assert.equal(r.rejected,true);assert.equal(r.eventualResponse,false);}
 }
 const before=M.cap({permanent:false,heal:6,horizon:5}),after=M.cap({permanent:false,heal:6,horizon:6});
 assert.equal(before.b,0);assert.equal(after.b,1);assert.equal(after.value,0);assert.equal(after.linearCompatible,false);
 assert.equal(M.cap({policy:'wait',permanent:false,heal:6,horizon:5}).completed,false);
 assert.equal(M.cap({policy:'wait',permanent:false,heal:6,horizon:6}).value,1);
});
test('Domínios inválidos falham; cada avaliação devolve estruturas isoladas',()=>{
 for(const [fn,args] of [['partition',{shards:0}],['partition',{span:12}],['partition',{hot:1.5}],['partition',{scheme:'bad'}],['placement',{layout:'bad'}],['placement',{scheme:'bad'}],['migration',{stage:6}],['migration',{fencing:1}],['migration',{catchup:'true'}],['migration',{route:'bad'}],['cap',{partition:1}],['cap',{policy:'bad'}],['cap',{heal:2}],['cap',{horizon:13}]])assert.throws(()=>M[fn](args),RangeError);
 const a=M.placement();a.before[0][0]='Z';a.records[0].old='Z';assert.equal(M.placement().before[0][0],'A');assert.notEqual(M.placement().records[0].old,'Z');
 const p=M.partition();p.records[0].key=99;assert.equal(M.partition().records[0].key,0);
});
