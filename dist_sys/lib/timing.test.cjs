const {test}=require('node:test'),assert=require('node:assert/strict');
const {synchrony,channels,clocks}=require('./timing.js');
test('Limite temporal é suficiente sob contrato; observado não é limite universal',()=>{
 for(let bound=1;bound<=8;bound++)for(let limit=1;limit<=8;limit++)for(let delay=1;delay<=bound;delay++)for(let service=1;service<=limit;service++){
  const r=synchrony({bound,limit,delay,service,deadline:2*bound+limit});
  // Referência: ticks de trânsito ida, serviço e volta, sem fórmula de produção.
  let tick=0;for(const phase of [delay,service,delay])for(let i=0;i<phase;i++)tick++;
  assert.equal(r.elapsed,tick);assert.equal(r.valid,true);assert.equal(r.received,true);
 }
 assert.equal(synchrony({service:3}).received,false);
 assert.equal(synchrony({delay:6,bound:5,deadline:30}).valid,false);
 assert.equal(synchrony({mode:'async',delay:60}).applies,false);
});
test('Estabilização é inclusiva no início e não é observável pelo cliente',()=>{
 for(let begin=0;begin<=30;begin++){
  assert.equal(synchrony({mode:'eventual',begin,gst:15}).applies,begin>=15);
  assert.equal(synchrony({mode:'sync',begin,gst:15}).applies,true);
  assert.equal(synchrony({mode:'async',begin,gst:15}).applies,false);
 }
 const early=synchrony({mode:'eventual',begin:14,delay:9}),late=synchrony({mode:'eventual',begin:15,delay:9});
 assert.equal(early.valid,true);assert.equal(late.valid,false);
});
test('Canal: referência por ticks conserva IDs, perda, cópias e ordem FIFO',()=>{
 for(const loss of ['none','A','B','C'])for(const duplicate of [false,true])for(const fifo of [false,true])for(const a of [1,8,20])for(const b of [1,2,20])for(const c of [1,3,20]){
  // Em cada tick, mensagens prontas podem chegar; FIFO retém todas após a primeira pendente.
  const pending=['A','B','C'].filter(id=>id!==loss).flatMap(id=>{
   const i='ABC'.indexOf(id),at=i+({A:a,B:b,C:c}[id]);
   return [{id,ready:at,copy:1},...(id==='B'&&duplicate?[{id,ready:at+1,copy:2}]:[])];
  });
  const expected=[];let last=-1;
  for(let t=0;t<=70;t++){
   for(let i=0;i<pending.length;){const p=pending[i];
    const first=pending[0];
    if(p.ready<=t&&(!fifo||(p===first&&t>last))){expected.push({id:p.id,at:t,copy:p.copy});pending.splice(i,1);last=t;}else i++;
   }
  }
  assert.equal(pending.length,0);
  const result=channels({a,b,c,loss,duplicate,fifo});
  // Natural mode scans send order at each tick, the explicit tie convention.
  assert.deepEqual(result.deliveries,expected);
  assert.equal(result.unique,loss==='none'?3:2);
  assert.equal(result.effects,result.unique+(duplicate&&loss!=='B'?1:0));
 }
});
test('Intervalos válidos contêm eventos reais e inferência estrita não inverte ordem',()=>{
 for(let offsetA=-5;offsetA<=5;offsetA++)for(let offsetB=-5;offsetB<=5;offsetB++)for(let epsilon=0;epsilon<=5;epsilon++)for(let gap=0;gap<=12;gap++){
  const r=clocks({time:10,gap,offsetA,offsetB,epsilon});
  if(r.valid){assert.ok(r.intervalA[0]<=10&&r.intervalA[1]>=10);assert.ok(r.intervalB[0]<=10+gap&&r.intervalB[1]>=10+gap);assert.notEqual(r.order,'B antes de A');if(gap===0)assert.equal(r.order,'ordem indeterminada');}
  else assert.equal(r.order,'garantia inválida');
 }
 const inverted=clocks();assert.equal(inverted.a,13);assert.equal(inverted.b,9);assert.equal(inverted.order,'ordem indeterminada');
 assert.equal(clocks({offsetA:0,offsetB:0,epsilon:1,gap:2}).order,'ordem indeterminada');
 assert.equal(clocks({offsetA:0,offsetB:0,epsilon:1,gap:3}).order,'A antes de B');
});
test('Entradas inválidas e isolamento dos resultados temporais',()=>{
 for(const bad of [{mode:'other'},{delay:0},{service:NaN},{begin:-1},{gst:31},{deadline:'12'}])assert.throws(()=>synchrony(bad),RangeError);
 for(const bad of [{a:21},{loss:'D'},{duplicate:'true'},{fifo:1}])assert.throws(()=>channels(bad),RangeError);
 for(const bad of [{offsetA:11},{epsilon:-1},{gap:21},{time:101}])assert.throws(()=>clocks(bad),RangeError);
 const r=channels();r.deliveries[0].id='X';assert.equal(channels().deliveries[0].id,'B');
});
