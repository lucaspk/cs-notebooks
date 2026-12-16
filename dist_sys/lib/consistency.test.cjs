const {test}=require('node:test'),assert=require('node:assert/strict');
const C=require('./consistency.js');
function permutations(a){if(!a.length)return [[]];return a.flatMap((v,i)=>permutations(a.filter((_,j)=>j!==i)).map(rest=>[v,...rest]));}
function reference(ops,contract){
 return permutations(ops).filter(order=>{
  const pos=Object.fromEntries(order.map((op,i)=>[op.id,i]));
  for(const a of ops)for(const b of ops)if(a!==b&&a.end<=b.start&&(contract==='linear'||a.client===b.client)&&pos[a.id]>pos[b.id])return false;
  const state={x:0,y:0};for(const op of order){if(op.kind==='read'&&op.value!==state[op.key])return false;if(op.kind==='write')state[op.key]=op.value;}return true;
 });
}
test('Busca de históricos coincide com enumeração independente das permutações',()=>{
 let checked=0;
 for(const key of ['x','y'])for(const readA of [0,1,2])for(const readB of [0,1,2])for(const starts of [[0,0,2,2],[0,1,2,3],[0,2,4,6]]){
  const ops=[
   {id:'a',client:'A',key:'x',kind:'write',value:1,start:starts[0],end:starts[0]+1},
   {id:'b',client:'B',key,kind:'write',value:2,start:starts[1],end:starts[1]+1},
   {id:'c',client:'A',key,kind:'read',value:readA,start:starts[2],end:starts[2]+1},
   {id:'d',client:'B',key:'x',kind:'read',value:readB,start:starts[3],end:starts[3]+1}
  ];
  for(const contract of ['linear','sequential']){
   const expected=reference(ops,contract),actual=C.check(ops,contract);
   assert.equal(actual.valid,expected.length>0);
   if(actual.valid)assert.ok(expected.some(order=>order.map(o=>o.id).join(',')===actual.witness.join(',')));
   checked++;
  }
 }
 assert.equal(checked,108);
});
test('Tempo real e ordem por cliente: sobreposição, regressão e ciclo de dois registradores',()=>{
 assert.equal(C.linear().valid,false);
 assert.deepEqual(C.linear({overlap:true}).witness,['r','w']);
 assert.deepEqual(C.linear({read:1}).witness,['w','r']);
 const stale=C.sequential();assert.equal(stale.valid,true);assert.equal(stale.linear,false);
 assert.equal(C.sequential({scenario:'same-client'}).valid,false);
 assert.equal(C.sequential({scenario:'two-registers'}).valid,false);
 for(const readA of [0,1])for(const readB of [0,1]){
  const r=C.sequential({scenario:'two-registers',readA,readB});assert.equal(r.valid,readA===1||readB===1);assert.equal(r.linear,readA===1&&readB===1);
 }
});
test('Validação de históricos, sem mutação, máximo de oito operações',()=>{
 const op={id:'a',client:'A',key:'x',kind:'write',value:1,start:0,end:2};
 for(const history of [[],[op,{...op}],[{...op,value:3}],[{...op,end:0}],[{...op,key:'z'}],[op,{...op,id:'b',start:1,end:3}],Array(9).fill(op)])assert.throws(()=>C.check(history),RangeError);
 assert.throws(()=>C.check([op],'causal'),RangeError);
 const before=JSON.stringify(op);const result=C.check([op]);result.ops[0].value=2;assert.equal(JSON.stringify(op),before);
 const eight=Array.from({length:8},(_,i)=>({...op,id:'w'+i,start:i*2,end:i*2+1}));assert.equal(C.check(eight).valid,true);
});
test('Dependências: referência de publicação e corte inclusivo para todos os atrasos',()=>{
 for(let post=1;post<=20;post++)for(let reply=1;reply<=20;reply++)for(let read=0;read<=30;read++)for(const dependent of [false,true])for(const enforce of [false,true]){
  const r=C.causal({post,reply,read,dependent,enforce});
  const postVisible=post<=read,replyVisible=(dependent&&enforce?Math.max(post,reply):reply)<=read;
  assert.equal(r.visible.includes('post'),postVisible);assert.equal(r.visible.includes('reply'),replyVisible);
  assert.equal(r.pending.includes('reply'),reply<=read&&!replyVisible);
  assert.equal(r.snapshotValid,!dependent||!replyVisible||postVisible);
  assert.equal(r.valid,!dependent||enforce||reply>=post||reply>read);
 }
 assert.equal(C.causal({enforce:false}).valid,false);
 const repaired=C.causal({enforce:false,read:8});assert.equal(repaired.snapshotValid,true);assert.equal(repaired.valid,false);
 assert.deepEqual(C.causal({read:8}).visible,['post','reply']);
});
test('Convergência: troca completa, partição permanente e resolução não convergente',()=>{
 for(let heal=0;heal<=8;heal++)for(let delay=1;delay<=8;delay++)for(let horizon=0;horizon<=20;horizon++){
  const r=C.eventual({heal,delay,horizon});assert.equal(r.converged,horizon>=heal+delay);assert.equal(r.conditions,true);
  const permanent=C.eventual({heal,delay,horizon,permanent:true});assert.equal(permanent.converged,false);assert.equal(permanent.delivery,null);
  const arrival=C.eventual({heal,delay,horizon,policy:'arrival'});assert.equal(arrival.converged,false);assert.equal(arrival.conditions,false);
 }
 assert.equal(C.eventual({horizon:6}).converged,false);assert.equal(C.eventual({horizon:7}).converged,true);
});
test('Entradas inválidas e isolamento dos cenários',()=>{
 for(const [fn,bad]of [[C.linear,{overlap:1}],[C.linear,{read:2}],[C.sequential,{scenario:'other'}],[C.sequential,{readA:'0'}],[C.causal,{post:0}],[C.causal,{read:31}],[C.causal,{enforce:'true'}],[C.eventual,{delay:0}],[C.eventual,{permanent:1}],[C.eventual,{policy:'other'}]])assert.throws(()=>fn(bad),RangeError);
 const r=C.causal();r.pending.push('fake');assert.deepEqual(C.causal().pending,['reply']);
});
