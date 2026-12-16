const {test}=require('node:test'),assert=require('node:assert/strict');
const R=require('./replication.js');
// Référence par ticks: un serveur d'application, file FIFO des logs déjà reçus.
function reference(count,gap,lag,apply){
 const log=[],queue=[];let running=null;
 for(let t=0;t<=200;t++){
  if(running&&running.done===t){log[running.id-1].applied=t;running=null;}
  if(t>=1&&(t-1)%gap===0&&(t-1)/gap<count){const id=(t-1)/gap+1;log.push({id,start:t-1,local:t,receive:t+lag,applied:null});}
  for(const w of log)if(w.receive===t)queue.push(w.id);
  if(!running&&queue.length)running={id:queue.shift(),done:t+apply};
 }
 return log;
}
test('Agenda de replicação coincide com servidor por ticks e conserva prefixos',()=>{
 for(const count of [1,3,5])for(const gap of [1,4,10])for(const lag of [1,3,10])for(const apply of [1,2,10]){
  const expected=reference(count,gap,lag,apply);assert.deepEqual(R.schedule({count,gap,lag,apply}),expected);
  for(const read of [0,1,7,10,30,100]){
   const r=R.leader({count,gap,lag,apply,read});assert.equal(r.local,expected.filter(w=>w.local<=read).length);assert.equal(r.durable,expected.filter(w=>w.receive<=read).length);assert.equal(r.value,expected.filter(w=>w.applied<=read).length);assert.ok(r.applied<=r.durable&&r.durable<=r.local);
  }
 }
});
test('Leitura em líder/seguidor distingue persistência e aplicação',()=>{
 const r=R.leader();assert.equal(r.local,2);assert.equal(r.durable,1);assert.equal(r.applied,1);
 assert.equal(R.leader({read:8}).durable,2);assert.equal(R.leader({read:8}).applied,1);
 assert.equal(R.leader({read:10}).value,2);assert.equal(R.leader({read:10,route:'leader'}).value,3);
 assert.equal(R.leader({lag:1,apply:6}).value,0);
});
test('Falha inclusiva e persistência: ACK remoto não perde confirmadas sob hipótese de sobrevivência',()=>{
 for(const count of [1,3,5])for(const gap of [1,4,10])for(const lag of [1,3,10])for(const apply of [1,2,10])for(let crash=0;crash<=60;crash++){
  const expected=reference(count,gap,lag,apply);
  for(const mode of ['async','durable','applied']){
   const r=R.durability({count,gap,lag,apply,crash,mode});
   const survived=expected.filter(w=>w.receive<=crash).map(w=>w.id);
   const confirmed=expected.filter(w=>(mode==='async'?w.local:(mode==='durable'?w.receive:w.applied)+lag)<=crash).map(w=>w.id);
   assert.deepEqual(r.survived,survived);assert.deepEqual(r.acknowledged,confirmed);
   assert.deepEqual(r.lost,confirmed.filter(id=>!survived.includes(id)));
   assert.deepEqual(r.unknown,survived.filter(id=>!confirmed.includes(id)));
   if(mode!=='async')assert.deepEqual(r.lost,[]);
  }
 }
});
test('Casos de fronteira: perda, escrita sem ACK e confirmação no instante da falha',()=>{
 assert.deepEqual(R.durability().lost,[2]);
 assert.deepEqual(R.durability({mode:'durable'}).acknowledged,[1]);
 assert.deepEqual(R.durability({mode:'applied'}).unknown,[1]);
 assert.deepEqual(R.durability({crash:8}).survived,[1,2]);
 assert.deepEqual(R.durability({crash:8}).lost,[]);
 const r=R.durability({crash:9,mode:'applied'});assert.deepEqual(r.acknowledged,[1]);assert.deepEqual(r.unknown,[2]);
});
test('Entradas inválidas e resultados isolados',()=>{
 for(const bad of [{count:0},{count:6},{gap:0},{lag:1.5},{apply:'2'}])assert.throws(()=>R.schedule(bad),RangeError);
 for(const bad of [{read:-1},{read:101},{route:'other'}])assert.throws(()=>R.leader(bad),RangeError);
 for(const bad of [{crash:-1},{mode:'sync'}])assert.throws(()=>R.durability(bad),RangeError);
 const r=R.schedule();r[0].local=99;assert.equal(R.schedule()[0].local,1);
});
