const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('./operations.js');
const bits=[false,true];
test('Fronteiras: tabela de dependências, falha de canal e propriedade de dados',()=>{
 for(const split of bits)for(const shared of bits)for(const async of bits)for(const down of bits){
  const r=M.boundaries({split,shared,async,down});
  const deps=split?(async?['estoque']:['estoque','auditoria']):[];
  assert.equal(r.remote,deps.length);assert.equal(r.completed,!deps.includes('auditoria')||!down);
  assert.equal(r.pending,split&&async&&down?1:0);assert.equal(r.shared,shared);
  assert.deepEqual(r.edges.map(e=>e[1]),async?['estoque']:['estoque','auditoria']);
 }
});
test('Segredos: autorização do resolvedor, cópia na imagem, validade e exposição independentes',()=>{
 const grant={narrow:{checkout:true,report:false},wide:{checkout:true,report:true}};
 for(const source of ['reference','image'])for(const principal of ['checkout','report'])for(const scope of ['narrow','wide'])for(const valid of bits)for(const logging of bits){
  const r=M.secrets({source,principal,scope,valid,logging});
  const hasCopy=source==='image'||grant[scope][principal];
  assert.equal(r.allowed,grant[scope][principal]);assert.equal(r.loaded,hasCopy);assert.equal(r.connected,hasCopy&&valid);
  assert.deepEqual(r.exposures,[...(source==='image'?['camadas/artefato']:[]),...(logging&&hasCopy?['log de diagnóstico']:[])]);
 }
});
test('Telemetria: descarte de traces não muda contador de borda; correlação exige propagação',()=>{
 for(const propagate of bits)for(const keep of bits)for(const label of ['route','request']){
  const r=M.telemetry({propagate,keep,label});assert.equal(r.failures,1);assert.equal(r.requests.length,4);
  assert.equal(r.requests.reduce((n,x)=>n+Number(x.error),0),1);
  assert.equal(r.series,label==='route'?2:4);assert.equal(r.spans.length,keep?2:0);
  assert.deepEqual(r.linked,!keep?[]:propagate?['checkout','estoque']:['checkout']);assert.equal(r.correlated,keep&&propagate);
 }
});
test('SLO: conjuntos independentes, sobreposição sem duplicação, pontos-base e população',()=>{
 const historicalErrors=new Set([0,1,2,3]),recentErrors=new Set([800,801,802,803,804,805]);
 const slow=new Set([4,5,6,7,804,805,806,807,808,809]);
 for(const window of ['all','recent'])for(const target of ['9900','9950','9990'])for(const metric of ['combined','status'])for(const limit of ['200','500']){
  const ids=Array.from({length:window==='all'?1000:200},(_,i)=>i+(window==='all'?0:800));
  const badIds=ids.filter(i=>historicalErrors.has(i)||recentErrors.has(i)||(metric==='combined'&&limit==='200'&&slow.has(i)));
  const r=M.slo({window,target,metric,limit}),budgetNumerator=ids.length*(10000-Number(target));
  assert.equal(r.total,ids.length);assert.equal(r.bad,badIds.length);assert.deepEqual(r.events.map(e=>e.id),ids);
  assert.equal(r.remainingUnits,budgetNumerator-badIds.length*10000);assert.equal(r.remaining,r.remainingUnits/10000);
  assert.equal(r.budget,budgetNumerator/10000);assert.equal(r.burn,badIds.length*10000/budgetNumerator);
 }
 assert.deepEqual([M.slo().bad,M.slo().budget,M.slo().remaining,M.slo().burn],[18,10,-8,1.8]);
 assert.equal(M.slo({window:'recent',target:'9990'}).budget,0.2);
 assert.equal(M.slo({metric:'status'}).remainingUnits,0);
});
test('Rollout: tabela explícita dos estados persistentes e leituras de versões',()=>{
 const table={
  'expand/dual':{ok:true,legacy:'Bia',modern:'Bia'},'expand/new':{ok:true,legacy:'Ana',modern:'Bia'},
  'contract/dual':{ok:false,legacy:null,modern:'Ana'},'contract/new':{ok:true,legacy:null,modern:'Bia'}
 };
 for(const schema of ['expand','contract'])for(const writer of ['dual','new'])for(const action of ['mixed','new','rollback']){
  const expected=table[schema+'/'+writer],r=M.rollout({schema,writer,action});
  assert.equal(r.writeAccepted,expected.ok);assert.deepEqual(r.data,{modern:expected.modern,legacy:expected.legacy});
  const versions=action==='mixed'?['v1','v2']:action==='new'?['v2']:['v1'];
  assert.deepEqual(r.reads,versions.map(version=>({version,available:version==='v2'||expected.legacy!==null,value:version==='v2'?expected.modern:expected.legacy})));
  const readsBia=action==='new'?expected.modern==='Bia':expected.legacy==='Bia'&&(action!=='mixed'||expected.modern==='Bia');
  assert.equal(r.consistent,expected.ok&&readsBia);
 }
});
test('Probes: agendas independentes de liberação, retirada e reinícios para todas as combinações',()=>{
 for(const startup of bits)for(const coupled of bits)for(const deadlock of bits){
  const r=M.probes({startup,coupled,deadlock});
  const expectedRestart=!startup?[2,5,8,11,14]:coupled?(deadlock?[7,14]:[7]):deadlock?[12]:[];
  const expectedReady=!startup?[]:coupled?(deadlock?[4]:[4,12,13,14]):deadlock?[4,9]:[4,9,10,11,12,13,14];
  assert.deepEqual(r.events.filter(e=>e.restart).map(e=>e.t),expectedRestart);
  assert.deepEqual(r.events.filter(e=>e.ready).map(e=>e.t),expectedReady);
  assert.equal(r.restarts,expectedRestart.length);assert.equal(r.readyTicks,expectedReady.length);
  assert.deepEqual(r.events.filter(e=>!e.dep).map(e=>e.t),[5,6,7,8]);assert.equal(r.events.length,15);
 }
});
test('Entradas inválidas são recusadas e chamadas não compartilham estado mutável',()=>{
 for(const [fn,input] of [['boundaries',{async:'true'}],['secrets',{source:'env'}],['secrets',{principal:'root'}],['telemetry',{label:'user'}],['slo',{target:'10000'}],['slo',{limit:200}],['rollout',{action:'restore'}],['probes',{startup:1}]])assert.throws(()=>M[fn](input));
 for(const fn of Object.keys(M)){const a=M[fn](),b=M[fn]();a.rows[0][0]='mutado';assert.notEqual(b.rows[0][0],'mutado');assert.notEqual(M[fn]().rows[0][0],'mutado');}
});
