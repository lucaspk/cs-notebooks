const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('./coordination.js');
test('Sessões: contextos distintos, destinos elegíveis e fronteira inclusiva',()=>{
 for(const scenario of ['own','monotonic'])for(const guarantee of ['none','ryw','monotonic','both'])for(let seen=0;seen<=3;seen++)for(let available=0;available<=3;available++)for(const route of ['leader','follower']){
  const r=M.session({scenario,guarantee,seen,available,route});
  const context=scenario==='own'?[0,1,2]:Array.from({length:seen+1},(_,i)=>i);
  const held=new Set(Array.from({length:(route==='leader'?3:available)+1},(_,i)=>i));
  const protects=guarantee==='both'||guarantee===(scenario==='own'?'ryw':'monotonic');
  assert.equal(r.completed,!protects||context.every(i=>held.has(i)));
  assert.equal(r.violation,r.completed&&!context.every(i=>held.has(i)));
 }
 assert.equal(M.session().completed,false);assert.equal(M.session({available:2}).value,2);
 assert.equal(M.session({scenario:'monotonic',guarantee:'ryw'}).violation,true);
});
test('2PC: falhas e recuperação mantêm decisões compatíveis sem abort heurístico',()=>{
 for(const vote of ['yes','no'])for(const failure of ['none','before','after','partial'])for(const recover of [false,true])for(let recovery=6;recovery<=10;recovery++)for(let horizon=0;horizon<=12;horizon++){
  const r=M.twoPhase({vote,failure,recover,recovery,horizon});assert.equal(r.agreement,true);assert.equal(r.decisionCompatible,true);
  if(vote==='no')assert.ok(!Object.values(r.state).includes('commit'));
  if(horizon>=recovery&&recover||horizon>=5&&failure==='none')assert.equal(r.blocked,0);
  if(failure==='before'&&horizon>=2&&(!recover||horizon<recovery))assert.equal(r.decision,null);
  if(failure==='after'&&horizon>=3&&(!recover||horizon<recovery))assert.equal(r.decision,vote==='yes'?'commit':'abort');
 }
 const partial=M.twoPhase();assert.deepEqual(partial.state,{A:'commit',B:'prepared'});assert.equal(partial.blocked,1);
 assert.deepEqual(M.twoPhase({recover:true,horizon:8}).state,{A:'commit',B:'commit'});
 assert.deepEqual(M.twoPhase({failure:'before',recover:true,horizon:8}).state,{A:'abort',B:'abort'});
});
test('2PC: timeout pode contradizer commit e recuperação não desfaz decisão final incorreta',()=>{
 const bad=M.twoPhase({heuristic:true});assert.deepEqual(bad.state,{A:'commit',B:'abort'});assert.equal(bad.agreement,false);assert.equal(bad.decisionCompatible,false);
 const recovered=M.twoPhase({heuristic:true,recover:true,horizon:8});assert.deepEqual(recovered.state,bad.state);assert.equal(recovered.agreement,false);
 const hidden=M.twoPhase({failure:'after',heuristic:true});assert.equal(hidden.agreement,true);assert.equal(hidden.decisionCompatible,false);
 const no=M.twoPhase({vote:'no',heuristic:true,recover:true,horizon:8});assert.equal(no.agreement,true);assert.equal(no.decisionCompatible,true);
});
test('Invariante: enumeração de pedidos e alocação de direitos conserva teto em serial/escrow',()=>{
 for(let capacity=1;capacity<=10;capacity++)for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)for(let rights=0;rights<=10;rights++)for(const partition of [false,true]){
  for(const policy of ['local','serial','escrow']){
   const r=M.invariant({capacity,a,b,rights,partition,policy});assert.equal(r.rightsA+r.rightsB,capacity);
   assert.equal(new Set(r.events).size,r.total);assert.equal(r.total,(r.acceptedA?a:0)+(r.acceptedB?b:0));
   if(policy!=='local')assert.equal(r.valid,true);
   if(policy==='escrow'){assert.equal(r.acceptedA,a<=Math.min(rights,capacity));assert.equal(r.acceptedB,b<=Math.max(capacity-rights,0));}
   if(policy==='serial'&&partition)assert.equal(r.statusB,'pending');
  }
 }
 assert.equal(M.invariant().total,6);assert.equal(M.invariant().valid,false);
 assert.equal(M.invariant({policy:'escrow',a:1,b:4}).total,1);
});
test('Projeto integrado: referência de contagem, identidade e leitura em todas as configurações',()=>{
 for(let stock=1;stock<=4;stock++)for(const mode of ['local','leader'])for(const partition of [false,true])for(const healed of [false,true])for(const retry of [false,true])for(const dedupe of [false,true])for(const guard of [false,true]){
  const r=M.project({stock,mode,partition,healed,retry,dedupe,guard});
  const countA=1+Number(retry&&!dedupe&&stock>=2);
  const countB=partition?(mode==='local'?1:0):Number(countA<stock);
  const expected=countA+countB;assert.equal(r.effects.length,expected);
  assert.equal(r.duplicates,countA>1);assert.equal(r.preserved,expected<=stock);
  const hasA=!partition||healed;assert.equal(r.visibleOwn,hasA);assert.equal(r.completed,!guard||hasA);
  if(r.completed)assert.equal(r.read,stock-(!partition||healed?expected:countB));else assert.equal(r.read,null);
  assert.equal(new Set(r.effects.map(e=>e.effect)).size,r.effects.length);
  if(healed)assert.deepEqual(r.ledger.A,r.ledger.B);
 }
 const divergent=M.project(),merged=M.project({healed:true});assert.equal(divergent.preserved,false);assert.equal(merged.read,-1);assert.equal(merged.preserved,false);
 const equalBalance=M.project({guard:false});assert.equal(equalBalance.read,0);assert.equal(equalBalance.visibleOwn,false);
 const leader=M.project({mode:'leader',healed:true});assert.equal(leader.preserved,true);assert.equal(leader.read,0);
});
test('Validação dos domínios e isolamento de estado',()=>{
 for(const [fn,args] of [['session',{seen:4}],['session',{route:'bad'}],['session',{guarantee:'bad'}],['twoPhase',{horizon:13}],['twoPhase',{recovery:5}],['twoPhase',{recover:1}],['twoPhase',{vote:'bad'}],['invariant',{capacity:0}],['invariant',{a:1.5}],['invariant',{rights:11}],['invariant',{policy:'bad'}],['project',{stock:0}],['project',{mode:'bad'}],['project',{guard:'yes'}],['project',{retry:1}]])assert.throws(()=>M[fn](args),RangeError);
 const a=M.project();a.effects[0].id='changed';assert.equal(M.project().effects[0].id,'a');const b=M.twoPhase();b.state.A='bad';assert.equal(M.twoPhase().state.A,'commit');
});
