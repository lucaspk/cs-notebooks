const {test}=require('node:test'),assert=require('node:assert/strict'),P=require('./protocols.js');
const flags=[false,true];
test('Paxos: matriz de duas escolhas e preempção após promessas',()=>{
 for(const chosen of flags)for(const ignore of flags)for(const preempt of flags){
  const r=P.paxos({chosen,ignore,preempt});
  const expected=chosen&&!ignore?'X':'Y';
  assert.equal(r.value,expected);assert.deepEqual(r.accepted,preempt?['b']:['b','c']);
  assert.equal(r.secondChosen,!preempt);assert.equal(r.safe,!(chosen&&ignore&&!preempt));
  assert.deepEqual(r.replies.map(v=>v.accepted?.value||null),chosen?['X',null]:[null,null]);
  assert.equal(r.acceptors[2].promise,preempt?3:2);
 }
});
test('RequestVote: prioridades de termo/índice, voto existente e alcance',()=>{
 const freshness={1:[false,false,false,false,false],2:[false,false,true,true,true],3:[true,true,true,true,true]};
 for(let term=4;term<=6;term++)for(let lastterm=1;lastterm<=3;lastterm++)for(let index=1;index<=5;index++)for(let reachable=0;reachable<=2;reachable++){
  const r=P.vote({term,lastterm,index,reachable}),fresh=freshness[lastterm][index-1];
  const expectedGrants=!fresh?[]:term===4?(reachable===2?['C']:[]):['A','C'].slice(0,reachable);
  assert.equal(r.fresh,fresh);assert.deepEqual(r.voters.filter(v=>v.grant).map(v=>v.id),expectedGrants);
  assert.equal(r.votes,expectedGrants.length+1);assert.equal(r.elected,expectedGrants.length>0);
  for(const v of r.voters){assert.equal(v.term,term);if(term>4&&!fresh)assert.equal(v.vote,null);}
 }
 // Um mandato novo limpa votedFor mesmo quando o log antigo leva à recusa.
 assert.equal(P.vote({term:5,lastterm:1}).voters[0].vote,null);
});
test('AppendEntries: fronteira precede mutação; heartbeat e reenvio não truncam sem conflito',()=>{
 const original={conflict:['a@1','b@2','x@2','y@2'],extra:['a@1','b@2','c@3','d@4']};
 for(const variant of ['conflict','extra'])for(const match of flags)for(const heartbeat of flags){
  const r=P.log({variant,match,heartbeat});
  const expected=variant==='conflict'&&match&&!heartbeat?['a@1','b@2','c@3']:original[variant];
  assert.equal(r.accepted,match);assert.deepEqual(r.before.map(e=>e.value+'@'+e.term),original[variant]);
  assert.deepEqual(r.follower.map(e=>e.value+'@'+e.term),expected);
 }
});
test('Commit: tabela independente de avanço e separação da aplicação',()=>{
 const expected={2:{false:[1,1,1,1,1],true:[1,1,2,2,2]},3:{false:[1,1,3,3,3],true:[1,1,3,3,3]}};
 for(const target of [2,3])for(let acks=1;acks<=5;acks++)for(const unsafe of flags)for(const apply of flags){
  const r=P.commit({target,acks,unsafe,apply}),ci=expected[target][unsafe][acks-1];
  assert.equal(r.commitIndex,ci);assert.equal(r.applied,apply?ci:1);assert.ok(r.applied<=r.commitIndex);
  assert.equal(r.safe,!(target===2&&unsafe&&acks>=3));
 }
});
test('Crash: tabela de voto/log persistentes e estado versus posição aplicada',()=>{
 const table={none:{term:4,vote:'A',logLength:2,grantsB:false,values:[20,15]},vote:{term:4,vote:null,logLength:2,grantsB:true,values:[20,15]},all:{term:0,vote:null,logLength:0,grantsB:true,values:[10,10]}};
 for(const [loss,e] of Object.entries(table))for(const rebuild of flags){const r=P.recovery({loss,rebuild});
  for(const k of ['term','vote','logLength','grantsB'])assert.equal(r[k],e[k]);
  assert.equal(r.value,e.values[Number(rebuild)]);
 }
});
test('Leituras: história write20 termina antes do read; barreira e aplicação são independentes',()=>{
 for(const mode of ['barrier','local'])for(const quorum of flags)for(let applied=2;applied<=4;applied++){
  const r=P.reads({mode,quorum,applied});
  if(mode==='local'){assert.equal(r.respond,true);assert.equal(r.value,applied===4?20:10);assert.equal(r.linear,false);}
  else if(!quorum||applied<4){assert.equal(r.respond,false);assert.equal(r.value,null);assert.equal(r.linear,null);}
  else{assert.equal(r.value,20);assert.equal(r.respond,true);assert.equal(r.linear,true);}
 }
});
test('Configuração conjunta: certificados enumerados nas duas configurações',()=>{
 const oldQuorums=['ab','ac','bc','abc'],newQuorums=['cd','ce','de','cde'];
 const contains=(acks,q)=>[...q].every(id=>acks.includes(id));
 for(const acks of ['abc','cde','bcd','abde','abcde'])for(const mode of ['joint','old','new']){
  const r=P.reconfigure({acks,mode}),o=oldQuorums.some(q=>contains(acks,q)),n=newQuorums.some(q=>contains(acks,q));
  assert.equal(r.oldMajority,o);assert.equal(r.newMajority,n);assert.equal(r.accepted,mode==='joint'?o&&n:mode==='old'?o:n);
 }
 assert.equal(P.reconfigure({acks:'abc'}).accepted,false);assert.equal(P.reconfigure({acks:'bcd'}).accepted,true);
});
test('Snapshot: replay independente dos comandos e mistura deliberada de estado/metadados',()=>{
 const apply=(value,index)=>index===1?10:value+(index===2?5:2);
 for(let cut=1;cut<=3;cut++)for(const atomic of flags)for(const compatible of flags){
  let expected=0;for(let i=1;i<=cut-(atomic?0:1);i++)expected=apply(expected,i);
  const r=P.snapshot({cut,atomic,compatible});assert.equal(r.storedValue,expected);
  if(compatible)for(let i=cut+1;i<=3;i++)expected=apply(expected,i);
  assert.equal(r.value,expected);assert.equal(r.storedIndex,cut);assert.equal(r.storedTerm,cut);
  if(atomic&&compatible)assert.equal(r.value,17);
 }
 assert.equal(P.snapshot({cut:2,atomic:false}).value,12);
});
test('Sessão/watch: matriz de cache e titularidade externa independentes',()=>{
 for(const expired of flags)for(const reread of flags)for(const fence of flags){
  const r=P.service({expired,reread,fence});assert.equal(r.cached,reread?30:10);
  assert.equal(r.oldAccepted,expired?!fence:true);
 }
});
test('BFT: enumerar todos os certificados e posições bizantinas até n7',()=>{
 for(let n=3;n<=7;n++)for(let f=1;f<=2;f++)for(let q=1;q<=n;q++){
  const subsets=[];for(let mask=0;mask<(1<<n);mask++){const ids=[];for(let i=0;i<n;i++)if(mask&(1<<i))ids.push(i);if(ids.length===q)subsets.push(ids);}
  let minCorrect=Infinity,minOverlap=Infinity;
  for(const a of subsets)for(const b of subsets){const overlap=a.filter(x=>b.includes(x));minOverlap=Math.min(minOverlap,overlap.length);
   // Enumerar adversários de tamanho f, sem pressupor a fórmula de interseção.
   for(let m=0;m<(1<<n);m++){const bad=[];for(let i=0;i<n;i++)if(m&(1<<i))bad.push(i);if(bad.length!==f)continue;
    minCorrect=Math.min(minCorrect,overlap.filter(x=>!bad.includes(x)).length);
   }
  }
  const r=P.byzantine({n,f,q});assert.equal(r.overlap,minOverlap);assert.equal(r.honestOverlap,minCorrect);assert.equal(r.intersectionSafe,minCorrect>0);
  assert.equal(r.available,subsets.some(a=>a.every(id=>id>=f)));
 }
});
test('Projeto: ledger independente de admissão, repetição R e época antiga',()=>{
 for(const quorum of flags)for(const durable of flags)for(const fence of flags)for(const dedupe of flags)for(const retry of flags){
  const r=P.design({quorum,durable,fence,dedupe,retry});let effects=0,attempts=0;const seen=new Set();
  if(quorum&&durable)for(const id of retry?['R','R']:['R']){attempts++;if(!dedupe||!seen.has(id))effects++;seen.add(id);}
  assert.equal(r.attempts,attempts);assert.equal(r.effects,effects);assert.equal(r.committed,attempts>0);
  assert.equal(r.stale,attempts>0&&!fence);
 }
});
test('Contratos inválidos e isolamento das avaliações de protocolos',()=>{
 const bad={paxos:{chosen:1},vote:{lastterm:4},log:{variant:'anything'},commit:{acks:6},recovery:{loss:'unknown'},reads:{applied:5},reconfigure:{acks:'xx'},snapshot:{cut:0},service:{fence:'yes'},byzantine:{n:3,q:4},design:{dedupe:1}};
 for(const [name,state] of Object.entries(bad))assert.throws(()=>P[name](state));
 for(const name of Object.keys(P)){const expected=P[name](),mutated=P[name]();mutated.rows[0][0]='mutated';assert.deepEqual(P[name](),expected);}
});
