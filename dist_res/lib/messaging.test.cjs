const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('./messaging.js');
test('ACK: tabela de cortes independente, perda e reentrega',()=>{
 // [efeito inicial, ACK enviado] em cada prefixo da agenda.
 const truth={before:{none:[1,true],'before-effect':[0,true],'after-effect':[1,true],'after-ack':[0,true]},after:{none:[1,true],'before-effect':[0,false],'after-effect':[1,false],'after-ack':[1,true]}};
 for(const mode of ['before','after'])for(const crash of Object.keys(truth[mode]))for(const lost of [false,true])for(const dedupe of [false,true]){
  const [effect,sent]=truth[mode][crash],redelivered=!sent||lost,r=M.delivery({mode,crash,lost,dedupe});
  assert.equal(r.initialEffects,effect);assert.equal(r.redelivered,redelivered);
  assert.equal(r.effects,effect+(redelivered&&(!dedupe||!effect)?1:0));assert.equal(r.ack,true);
 }
 assert.equal(M.delivery({mode:'before',crash:'before-effect'}).effects,0);
 assert.equal(M.delivery({dedupe:false}).effects,2);
});
test('Outbox: atomicidade da intenção, recuperação e inbox de efeito',()=>{
 for(const mode of ['direct','outbox'])for(const crash of ['none','before-commit','after-commit','after-publish'])for(const retry of [false,true])for(const consumercrash of [false,true])for(const inbox of [false,true]){
  const table={direct:{none:1,'before-commit':0,'after-commit':0,'after-publish':1},outbox:{none:1,'before-commit':0,'after-commit':retry?1:0,'after-publish':retry?2:1}};
  const r=M.outbox({mode,crash,retry,consumercrash,inbox}),pubs=table[mode][crash];
  assert.equal(r.committed,crash!=='before-commit');assert.equal(r.publications,pubs);
  const delivered=pubs+(consumercrash&&pubs>0?1:0);assert.equal(r.deliveries,delivered);assert.equal(r.effects,inbox?(delivered?1:0):delivered);
  if(!r.committed){assert.equal(r.intent,false);assert.equal(r.effects,0);}
  if(mode==='outbox'&&r.committed&&retry)assert.equal(r.pending,false);
 }
 assert.equal(M.outbox({crash:'after-commit',retry:false}).pending,true);
});
function referenceOrdering(routing,workers,slow){
 const tasks=[['a1','a',1,slow],['a2','a',2,1],['b1','b',1,1],['b2','b',2,1]],queues=[[],[]],running=[],done=[],v={a:0,b:0};
 tasks.forEach((x,i)=>queues[routing==='key'?(x[1]==='a'?0:1):i%2].push({id:x[0],key:x[1],op:x[2],duration:x[3],index:i}));
 for(let t=0;t<=20;t++){
  const completed=running.filter(x=>x.end===t).sort((a,b)=>a.index-b.index);
  for(const x of completed){v[x.key]=x.op===1?v[x.key]+1:v[x.key]*2;done.push([x.id,t,v[x.key]]);running.splice(running.indexOf(x),1);}
  for(let p=0;p<2;p++){let idle=workers-running.filter(x=>x.p===p).length;while(idle-->0&&queues[p].length){const x=queues[p].shift();running.push({...x,p,end:t+x.duration});}}
 }
 return {done,v};
}
test('Ordenação: simulador por ticks contra agenda, ordem por chave e concorrência',()=>{
 for(const routing of ['key','split'])for(const workers of [1,2])for(let slow=1;slow<=8;slow++){
  const r=M.ordering({routing,workers,slow}),ref=referenceOrdering(routing,workers,slow);
  assert.deepEqual(r.values,ref.v);assert.deepEqual(r.events.map(e=>[e.id,e.end,e.value]),ref.done);
  if(routing==='key'&&workers===1)assert.equal(r.ordered,true);
 }
 assert.equal(M.ordering({workers:2}).values.a,1);
 assert.equal(M.ordering({routing:'split'}).values.a,1);
});
function referencePressure(arrivals,service,capacity,ticks,policy){
 const external=[],internal=[];let generated=0,served=0,rejected=0,peak=0;
 for(let t=0;t<ticks;t++){
  for(let i=0;i<arrivals;i++)external.push(++generated);
  while(external.length&&(policy==='buffer'||internal.length<capacity))internal.push(external.shift());
  if(policy==='reject')while(external.length){external.shift();rejected++;}
  peak=Math.max(peak,internal.length);
  for(let i=0;i<service&&internal.length;i++){internal.shift();served++;}
 }
 return {generated,served,rejected,peak,internal:internal.length,external:external.length};
}
test('Backpressure: referência por itens únicos e conservação em todas as políticas',()=>{
 for(let arrivals=0;arrivals<=8;arrivals++)for(let service=1;service<=6;service++)for(let capacity=1;capacity<=12;capacity++)for(const ticks of [1,6,12])for(const policy of ['buffer','reject','backpressure']){
  const r=M.pressure({arrivals,service,capacity,ticks,policy}),ref=referencePressure(arrivals,service,capacity,ticks,policy);
  for(const key of Object.keys(ref))assert.equal(r[key],ref[key]);
  assert.equal(r.generated,r.served+r.internal+r.external+r.rejected);
  if(policy!=='buffer')assert.ok(r.peak<=capacity);
  if(policy==='backpressure')assert.equal(r.rejected,0);
 }
 const r=M.pressure();assert.equal(r.external,4);assert.equal(r.internal,2);assert.equal(r.served,12);
 assert.equal(M.pressure({policy:'buffer'}).peak,8);
 assert.equal(M.pressure({policy:'reject'}).rejected,4);
});
test('Domínios inválidos e isolamento entre execuções',()=>{
 for(const [fn,input] of [[M.delivery,{mode:'x'}],[M.delivery,{lost:1}],[M.delivery,{crash:'during'}],[M.outbox,{retry:0}],[M.outbox,{mode:'x'}],[M.ordering,{workers:0}],[M.ordering,{slow:1.5}],[M.pressure,{service:0}],[M.pressure,{arrivals:-1}],[M.pressure,{policy:'x'}],[M.pressure,{ticks:NaN}]])assert.throws(()=>fn(input));
 const r=M.ordering();r.values.a=99;r.events[0].id='x';assert.equal(M.ordering().values.a,2);assert.equal(M.ordering().events[0].id,'b1');
});
