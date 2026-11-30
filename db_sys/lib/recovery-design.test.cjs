const {test}=require('node:test'),assert=require('node:assert/strict');
const D=require('./recovery-design.js');
test('serialização: grafo derivado, retry e contraexemplo de rotina incorreta',()=>{
 const skew=D.serializable();assert.deepEqual(new Set(skew.edges),new Set(['1→2','2→1']));assert.equal(skew.cyclic,true);assert.equal(skew.invariant,false);assert.equal(skew.aborted,false);
 const serial=D.serializable({schedule:'serial'});assert.deepEqual(serial.edges,['1→2']);assert.equal(serial.invariant,true);
 const retry=D.serializable({policy:'serializable'});assert.equal(retry.aborted,true);assert.deepEqual(retry.final,serial.final);
 for(const policy of ['snapshot','serializable']){const independent=D.serializable({schedule:'independent',policy});assert.deepEqual(independent.edges,[]);assert.equal(independent.cyclic,false);assert.equal(independent.invariant,false);assert.equal(independent.aborted,false);}
});
test('WAL: todas as fronteiras de log, flush de página e violação da ordem',()=>{
 for(let stable=0;stable<=3;stable++)for(const flush of ['none','A','both'])for(const enforce of [false,true]){
  const r=D.wal({stable,flush,enforce});assert.equal(r.committed,stable===3);
  const attempted=flush==='none'?[]:flush==='A'?['A']:['A','B'];const lsn={A:1,B:2};
  const expectedWritten=attempted.filter(item=>!enforce||lsn[item]<=stable);
  assert.deepEqual(r.written,expectedWritten);assert.deepEqual(r.blocked,enforce?attempted.filter(item=>lsn[item]>stable):[]);
  assert.equal(r.unsafe,expectedWritten.some(item=>lsn[item]>stable));
  assert.deepEqual(r.disk,{A:expectedWritten.includes('A')?70:100,B:expectedWritten.includes('B')?80:50});
  if(r.unsafe)assert.equal(r.recovered,null);else{assert.deepEqual(r.recovered,stable===3?{A:70,B:80}:{A:100,B:50});assert.equal(r.recovered.A+r.recovered.B,150);}
 }
});
test('recuperação: checkpoints possíveis não mudam estado confirmado, apenas varredura',()=>{
 const expected=[{A:100,B:50},{A:100,B:50},{A:70,B:50},{A:70,B:50},{A:70,B:80},{A:70,B:80}];
 for(let end=0;end<=5;end++)for(const checkpoint of [0,2,4])for(const flush of [false,true]){
  const r=D.recovery({end,checkpoint,flush});assert.equal(r.valid,checkpoint<=end);
  if(!r.valid)continue;
  assert.deepEqual(r.recovered,expected[end]);assert.equal(r.scanned,end-checkpoint);
  assert.deepEqual(r.redone,[1,3].filter(lsn=>lsn>checkpoint&&lsn+1<=end));
  assert.deepEqual(r.ignored,[1,3,5].filter(lsn=>lsn>checkpoint&&lsn<=end&&lsn+1>end));
  assert.ok(r.recovered.A!==60,'T3 perdedora nunca aparece nas páginas');
  if(flush)assert.deepEqual(r.disk,r.recovered,'redo repetido sobre imagem já gravada é idempotente');
 }
});
test('restauração: todas as bases/alvos/lacunas e logs sem depender de prefixos incorporados',()=>{
 const states={0:{A:100,B:50},2:{A:70,B:50},4:{A:70,B:80},6:{A:60,B:80}};
 for(const base of [0,2,4])for(const target of [0,2,4,6])for(let available=0;available<=6;available++)for(let gap=0;gap<=6;gap++)for(const verified of [false,true]){
  const r=D.backup({base,target,available,gap,verified});
  const needed=Array.from({length:Math.max(0,target-base)},(_,i)=>base+i+1);
  const valid=verified&&target>=base&&needed.every(lsn=>lsn<=available&&lsn!==gap);
  assert.equal(r.errors.length===0,valid,JSON.stringify({base,target,available,gap,verified}));
  assert.deepEqual(r.restored,valid?states[target]:null);assert.deepEqual(r.snapshot,states[base]);assert.equal(r.lostCommits,(6-target)/2);
 }
 // A verified base at the target needs no archived records at all.
 assert.deepEqual(D.backup({base:4,target:4,available:0,gap:1}).restored,states[4]);
});
test('réplica: reconhecimento, visibilidade, barreiras e perda em todas as posições',()=>{
 for(let received=0;received<=4;received++)for(let applied=0;applied<=4;applied++)for(const policy of ['async','receipt','apply'])for(const route of ['replica','primary'])for(let token=0;token<=4;token++)for(const wait of [false,true]){
  const r=D.replication({received,applied,policy,route,token,wait}),a=Math.min(applied,received);
  assert.equal(r.effectiveApplied,a);assert.equal(r.acked,policy==='async'?4:policy==='receipt'?received:a);
  assert.ok(r.effectiveApplied<=received);assert.equal(r.unreplicated,4-received);assert.equal(r.acknowledgedLost,policy==='async'?4-received:0);
  const visible=route==='primary'?4:wait&&received>=token?Math.max(a,token):a;
  assert.equal(r.visible,visible);assert.equal(r.pending,wait&&visible<token);assert.equal(r.value,r.pending?null:100-10*visible);
  if(wait&&!r.pending)assert.ok(r.visible>=token);
 }
});
test('projeto: conservação, idempotência e custo de acesso são propriedades diferentes',()=>{
 for(let stock=1;stock<=3;stock++)for(let quantity=1;quantity<=2;quantity++)for(const atomic of [false,true])for(const unique of [false,true])for(const retry of [false,true]){
  const input={stock,quantity,atomic,unique,retry},r=D.design(input),scan=D.design({...input,index:false});
  assert.deepEqual(r.orders,scan.orders);assert.equal(r.remaining,scan.remaining);assert.equal(scan.lookups,r.lookups*2);
  if(atomic){assert.equal(r.invariant,true);assert.ok(r.reserved<=stock);assert.equal(r.remaining,stock-r.reserved);}
  if(unique)assert.equal(new Set(r.orders.map(o=>o.request)).size,r.orders.length);
  if(stock<quantity){assert.equal(r.orders.length,0);assert.equal(r.invariant,true);}
 }
 const bad=D.design();assert.equal(bad.reserved,2);assert.equal(bad.remaining,0);assert.equal(bad.invariant,false);
 const input={stock:3,atomic:true,retry:true};assert.equal(D.design({...input,unique:false}).duplicate,true);assert.equal(D.design({...input,unique:false}).remaining,0);assert.equal(D.design(input).remaining,1);
});
test('contratos rejeitam entradas inválidas e resultados não compartilham mutação',()=>{
 for(const [fn,input] of [['serializable',{schedule:'unknown'}],['serializable',{policy:0}],['wal',{stable:'3'}],['wal',{stable:4}],['wal',{enforce:'false'}],['recovery',{checkpoint:1}],['backup',{target:3}],['backup',{available:7}],['replication',{applied:-1}],['replication',{wait:1}],['design',{stock:0}],['design',{quantity:1.5}],['design',{atomic:'true'}]])assert.throws(()=>D[fn](input));
 for(const fn of Object.keys(D)){const a=D[fn](),baseline=JSON.stringify(a);a.rows[0][0]='mutated';if(a.orders)a.orders.push({});if(a.recovered)a.recovered.A=-99;assert.equal(JSON.stringify(D[fn]()),baseline,fn);}
});
