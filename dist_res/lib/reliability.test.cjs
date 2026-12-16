const {test}=require('node:test'),assert=require('node:assert/strict'),R=require('./reliability.js');
test('Orçamento fim a fim: fronteiras, retorno e reinicialização tardia',()=>{
 assert.equal(R.deadline().committed,false);
 assert.equal(R.deadline({policy:'reset'}).response,10);
 assert.equal(R.deadline({service:4}).success,true);
 assert.equal(R.deadline({service:5,reserve:0}).committed,true);
 assert.equal(R.deadline({service:5,reserve:0}).success,false);
 for(let deadline=1;deadline<=30;deadline++)for(let pre=0;pre<=10;pre++)for(let service=1;service<=15;service++)for(let reserve=0;reserve<=4;reserve++){
  const s=R.deadline({deadline,pre,service,reserve});
  // Oráculo: ocupar ticks de execução e reservar explicitamente os slots restantes.
  const occupied=Array.from({length:service},(_,i)=>pre+2+i),last=occupied.at(-1);
  assert.equal(s.committed,last+reserve<=deadline);
  assert.equal(s.success,last+Math.max(1,reserve)<=deadline);
  if(s.committed&&reserve>=1)assert.ok(s.response<=deadline);
 }
});
test('Cancelamento: agenda exaustiva e empate antes do commit',()=>{
 for(let effect=1;effect<=12;effect++)for(let cancel=0;cancel<=10;cancel++)for(let delay=0;delay<=8;delay++)for(const cooperate of [false,true]){
  const r=R.cancellation({effect,cancel,delay,cooperate});
  const events=[{at:cancel+delay,kind:'signal',rank:0},{at:effect,kind:'commit',rank:1}].sort((a,b)=>a.at-b.at||a.rank-b.rank);
  let stopped=false,committed=false;for(const e of events){if(e.kind==='signal')stopped=cooperate;else committed=!stopped;}
  assert.equal(r.committed,committed);
 }
 assert.equal(R.cancellation({delay:2}).prevented,true);
});
test('Retries: agendas manuais, orçamento e teto inclusive',()=>{
 assert.deepEqual(R.retry().events.map(e=>[e.start,e.end]),[[0,2],[3,5],[7,9]]);
 assert.deepEqual(R.retry({mode:'fixed'}).events.map(e=>[e.start,e.end]),[[0,2],[3,5],[6,8],[9,11]]);
 assert.equal(R.retry({deadline:8}).success,false);
 assert.equal(R.retry({recover:3}).used,2);
 assert.equal(R.retry({recover:6,mode:'fixed'}).events.at(-1).end,8);
 assert.equal(R.retry({recover:6}).events.at(-1).end,9);
 for(let attempts=1;attempts<=5;attempts++)for(let base=1;base<=4;base++)for(let deadline=1;deadline<=40;deadline++)for(let recover=0;recover<=30;recover+=3)for(let work=1;work<=4;work++)for(const mode of ['fixed','exponential']){
  const q=R.retry({attempts,base,work,deadline,recover,mode});
  for(const s of [q]){assert.ok(s.used<=attempts);assert.ok(s.events.every(e=>e.end<=deadline));assert.equal(s.success,s.events.some(e=>e.start>=recover));assert.ok(s.events.slice(0,-1).every(e=>!e.ok));}
  // Referência por ticks: só emite se relógio livre e há duração completa restante.
  let next=0,count=0,success=false,wait=base;for(let t=0;t<=deadline;t++){
   if(t!==next||count===attempts||t+work>deadline||success)continue;
   count++;success=t>=recover;next=t+work+Math.min(8,wait);if(mode==='exponential')wait*=2;
  }
  assert.equal(q.used,count);assert.equal(q.success,success);
 }
});
test('Jitter: reprodução, tetos e concentração sem promessa universal',()=>{
 assert.equal(R.jitter({mode:'fixed'}).peak,4);assert.equal(R.jitter().peak,2);
 for(let seed=1;seed<=99;seed++)for(const mode of ['fixed','full']){
  const r=R.jitter({seed,mode});assert.deepEqual(r,R.jitter({seed,mode}));assert.equal(r.events.length,12);
  assert.equal(Object.values(r.bins).reduce((a,b)=>a+b,0),12);
  for(let c=1;c<=4;c++){let previous=0;for(const e of r.events.filter(e=>e.client===c)){assert.ok(e.wait>=0&&e.wait<=e.cap);assert.equal(e.at-previous,1+e.wait);previous=e.at;}}
 }
 // Limites máximos de UI e espera zero válida.
 assert.equal(R.jitter({clients:8,rounds:4,base:4,seed:99}).events.length,32);
 assert.ok(R.jitter().events.some(e=>e.wait===0));
});
test('Identidade e atomicidade: efeitos por intenção e conflito de parâmetros',()=>{
 for(const identity of ['same','distinct'])for(const changed of [false,true])for(const mode of ['atomic','split','none'])for(const crash of [false,true]){
  const r=R.idempotency({identity,changed,mode,crash});
  const remembered=mode==='atomic'||mode==='split'&&!crash,repeat=identity==='same'&&remembered;
  assert.equal(r.effects.length,repeat?1:2);
  assert.equal(r.outcomes[1].status,repeat?(changed?'conflict':'replay'):'created');
  if(repeat&&!changed)assert.equal(r.outcomes[0].result,r.outcomes[1].result);
 }
 assert.equal(R.idempotency({identity:'distinct'}).effects.length,2);
 assert.equal(R.idempotency({mode:'split'}).effects.length,2);
});
test('Retenção: fronteira semiaberta e replay após perda de marcador',()=>{
 for(let ttl=1;ttl<=12;ttl++)for(let late=1;late<=16;late++)for(const pinned of [false,true])for(const changed of [false,true]){
  const r=R.retention({ttl,late,pinned,changed});const validInstants=new Set(Array.from({length:ttl},(_,t)=>t));
  const known=pinned||validInstants.has(late);assert.equal(r.retained,known);assert.equal(r.effects,known?1:2);
  assert.equal(r.status,known?(changed?'conflict':'replay'):'created');
 }
 assert.equal(R.retention({ttl:5,late:5}).effects,2);
});
test('Contratos inválidos rejeitados e resultados não compartilham estado',()=>{
 for(const [fn,input] of [[R.deadline,{deadline:0}],[R.deadline,{policy:'x'}],[R.deadline,{reserve:NaN}],[R.cancellation,{cooperate:1}],[R.cancellation,{effect:0}],[R.retry,{attempts:6}],[R.retry,{work:1.5}],[R.jitter,{seed:0}],[R.jitter,{mode:'x'}],[R.idempotency,{changed:'false'}],[R.idempotency,{identity:'payload'}],[R.retention,{ttl:0}],[R.retention,{pinned:0}]])assert.throws(()=>fn(input));
 const a=R.idempotency();a.effects[0].body=999;assert.equal(R.idempotency().effects[0].body,10);
});
