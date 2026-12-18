const {test}=require('node:test'),assert=require('node:assert/strict'),E=require('./elasticity.js');
const bool=[false,true];
test('Escala: todas métricas/atrasos/boot/tetos/backend com contabilidade por tick',()=>{
 for(const metric of ['offered','served'])for(let lag=0;lag<=2;lag++)for(let boot=1;boot<=2;boot++)for(let max=2;max<=6;max++)for(const backend of ['4','12']){
  const r=E.autoscale({metric,lag,boot,max,backend}),load=[2,2,8,8,8,2,2,2],starts=[],served=[];
  for(let t=0;t<8;t++){
   const index=t-1-lag,signal=index<0?2:metric==='offered'?load[index]:served[index];let target=2;
   while(target<max&&target*2<signal)target++;
   const live=2+starts.filter(x=>x+boot<=t).length,previous=starts.length;
   while(2+starts.length<target)starts.push(t);
   served[t]=Math.min(load[t],live*2,+backend);const e=r.history[t];
   assert.equal(e.ready,live);assert.equal(e.pending,starts.filter(x=>x+boot>t).length);assert.equal(e.created,starts.length-previous);assert.equal(e.desired,target);assert.equal(e.observed,signal);assert.equal(e.served,served[t]);assert.equal(e.rejected,load[t]-served[t]);assert.ok(e.ready+e.pending<=max);
  }assert.equal(r.rejected,load.reduce((n,x,t)=>n+x-served[t],0));
 }
});
test('Escala: recusa passada, sinal saturado e backend limitado',()=>{
 assert.equal(E.autoscale().rejected,8);assert.equal(E.autoscale({metric:'served'}).rejected,12);assert.equal(E.autoscale({lag:1}).rejected,12);assert.equal(E.autoscale({boot:2}).rejected,12);assert.equal(E.autoscale({backend:'4'}).rejected,12);assert.equal(E.autoscale().history[4].ready,4);
});
test('Eventos: todas agendas contra tabela independente de prazos e IDs',()=>{
 for(const concurrency of [1,2])for(const budget of ['450','490','600'])for(const warm of bool)for(const acklost of bool)for(const dedup of bool){
  const r=E.events({concurrency,budget,warm,acklost,dedup}),retry=(!warm&&budget!=='600')||acklost;
  const ids=retry?['E1','E2','E1']:['E1','E2'];assert.deepEqual(r.history.map(x=>x.id),ids);
  const effects=[];for(let i=0;i<ids.length;i++){
   const cold=!warm&&i<concurrency,effectExists=!cold||budget!=='450',id=ids[i];if(effectExists&&(!dedup||!effects.includes(id)))effects.push(id);
   const e=r.history[i];assert.equal(e.cold,cold);assert.equal(e.wave,Math.floor(i/concurrency));assert.equal(e.effectAt,cold?480:80);assert.equal(e.endAt,cold?500:100);
   const expectedStatus=cold&&budget==='450'?'timeout-before-effect':cold&&budget==='490'?'timeout-after-effect':i===0&&acklost?'ack-lost':'success';assert.equal(e.status,expectedStatus);
  }assert.deepEqual(r.effects,effects);assert.ok(r.history.length<=3);
 }
 assert.deepEqual(E.events({budget:'450',concurrency:2}).effects,['E1']);assert.deepEqual(E.events({dedup:false}).effects,['E1','E2','E1']);
});
test('IaC: ordem das dependências, falha parcial e vínculos perdidos',()=>{
 for(const bound of bool)for(const replace of bool)for(const fail of bool){
  const r=E.plan({bound,replace,fail}),names=bound?(replace?['database','api','db-old']:[]):['network','database','api'];assert.deepEqual(r.actions.map(x=>x.name),names);assert.equal(r.duplicateRisk,!bound);
  const failure=names.includes('api')&&fail;assert.equal(r.complete,!failure);
  for(let i=0;i<r.executed.length;i++){const a=r.executed[i];assert.equal(a.name,names[i]);assert.equal(a.status,failure&&a.name==='api'?'failed':'done');}
  if(bound&&replace){assert.equal(r.database,'db-new');assert.equal(r.api,fail?'db-old':'db-new');assert.equal(r.oldRetained,fail);assert.equal(r.executed.some(a=>a.name==='db-old'),!fail);}
  if(!bound){assert.equal(r.database,'db-new');assert.equal(r.api,fail?null:'db-new');assert.equal(r.network,true);}
  if(bound&&!replace){assert.equal(r.api,'db-old');assert.equal(r.executed.length,0);}
 }
});
test('Drift: tabela dos três estados e diferença entre observar, restaurar e adotar',()=>{
 for(const change of ['none','manual','deleted'])for(const refresh of bool)for(const mode of ['restore','adopt','refresh-only']){
  const remoteBefore={none:2,manual:4,deleted:null}[change],r=E.drift({change,refresh,mode});
  let expected={config:2,stored:refresh?remoteBefore:2,remote:remoteBefore,action:'none'};
  if(mode==='restore'&&refresh&&change!=='none')expected={config:2,stored:2,remote:2,action:change==='deleted'?'create':'update'};
  if(mode==='adopt'){
   if(!refresh)expected.action='need-observation';else if(change==='deleted')expected.action='cannot-adopt-missing';else{expected.config=remoteBefore;expected.action='edit-config';}
  }
  assert.equal(r.desired,expected.config);assert.equal(r.stored,expected.stored);assert.equal(r.remote,expected.remote);assert.equal(r.action,expected.action);assert.equal(r.matches,expected.config===expected.remote);
 }
});
test('Custos: aritmética em centavos, unidades e independência dos limites',()=>{
 for(const replicas of [1,3,6])for(const hours of [1,10,24])for(const storage of [0,20,100])for(const egress of [0,10,100])for(const quota of [1,4,6])for(const budget of [1,30,100]){
  const r=E.costs({replicas,hours,storage,egress,quota,budget});let c=0;for(let n=0;n<replicas;n++)for(let h=0;h<hours;h++)c+=50;
  const components=[c,storage+storage,egress*10];assert.deepEqual([r.compute,r.disks,r.transfer],components);assert.equal(r.total,components.reduce((a,b)=>a+b));assert.equal(r.within,r.total<=budget*100);assert.equal(r.admissible,replicas<=quota);assert.ok(Number.isSafeInteger(r.total));
 }
 assert.equal(E.costs().total,1640);assert.equal(E.costs({hours:20}).total,3140);assert.equal(E.costs({egress:100}).total,2540);assert.equal(E.costs({replicas:5}).total,2640);
 assert.equal(E.costs({budget:10}).admissible,true);assert.equal(E.costs({replicas:5}).within,true);assert.equal(E.costs({replicas:5}).admissible,false);
});
test('Entradas: limites, strings numéricas e flags estritas',()=>{
 for(const [fn,key,min,max] of [['autoscale','lag',0,2],['autoscale','boot',1,2],['autoscale','max',2,6],['events','concurrency',1,2],['costs','hours',1,24],['costs','replicas',1,6],['costs','storage',0,100],['costs','egress',0,100],['costs','quota',1,6],['costs','budget',1,100]]){
  for(const value of [null,false,'',min-1,max+1,1.5,'2x'])assert.throws(()=>E[fn]({[key]:value}));assert.deepEqual(E[fn]({[key]:String(min)}),E[fn]({[key]:min}));
 }
 for(const [fn,key]of [['autoscale','metric'],['autoscale','backend'],['events','budget'],['drift','change'],['drift','mode']])assert.throws(()=>E[fn]({[key]:'INVALID'}));
 for(const [fn,key]of [['events','dedup'],['events','warm'],['events','acklost'],['plan','bound'],['plan','replace'],['plan','fail'],['drift','refresh']])assert.throws(()=>E[fn]({[key]:'false'}));
});
test('Pureza: entradas congeladas e saídas novas, inclusive estados internos',()=>{
 for(const [fn,s]of [['autoscale',{max:4}],['events',{dedup:true}],['plan',{replace:true}],['drift',{mode:'restore'}],['costs',{replicas:3}]]){
  Object.freeze(s);const a=E[fn](s),b=E[fn](s);assert.deepEqual(a,b);a.rows[0][0]='modificado';assert.notDeepEqual(a,b);assert.deepEqual(E[fn](s),b);
 }
 const a=E.plan({replace:true});a.actions[0].depends.push('x');assert.deepEqual(E.plan({replace:true}).actions[0].depends,['network']);
});
