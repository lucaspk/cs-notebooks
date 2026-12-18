const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('./recovery.js');
const bits=[false,true];
test('Backup: conteúdo recuperável por histórico independente e condições de acesso',()=>{
 const events=[{t:1,id:'O1'},{t:3,id:'O2'}];
 for(const isolated of bits)for(const key of bits)for(const valid of bits)for(const point of ['before','after'])for(const logs of bits){
 const r=M.backup({isolated,key,valid,point,logs});const accessible=isolated&&key&&valid;
 const cutoff=accessible&&point==='before'?(logs?3:2):null;
 assert.deepEqual(r.orders,cutoff===null?[]:events.filter(x=>x.t<=cutoff).map(x=>x.id));assert.equal(r.through,cutoff);assert.equal(r.recovered,cutoff!==null);assert.equal(r.accessible,accessible);assert.deepEqual(r.replica,[]);
 }
});
test('DR: matrizes de objetivos e soma independente das etapas',()=>{
 const rows=[['backup',5,[2,12,1,2],2],['pilot',2,[2,6,1,2],5],['warm',1,[2,2,1,2],9]];
 for(const [strategy,lag,stages,cost]of rows)for(const scope of ['local','remote'])for(const failure of ['zone','region'])for(const access of bits)for(let rpo=0;rpo<=10;rpo++)for(let rto=1;rto<=30;rto++){
 const r=M.disaster({strategy,scope,failure,access,rpo,rto}),possible=access&&!(scope==='local'&&failure==='region');let sum=0;for(const t of stages)sum+=t;
 assert.equal(r.recoverable,possible);assert.equal(r.loss,possible?lag:null);assert.equal(r.downtime,possible?sum:null);assert.equal(r.meets,possible&&lag<=rpo&&sum<=rto);assert.equal(r.cost,cost);
 }
});
test('Incidents: tabela de decisão e distinção mitigação/validação',()=>{
 const expected={deploy:{rollback:true,scale:false,grant:false,restart:false},capacity:{rollback:false,scale:true,grant:false,restart:false},iam:{rollback:false,scale:false,grant:true,restart:false}};
 for(const cause of Object.keys(expected))for(const action of Object.keys(expected[cause]))for(const evidence of bits)for(const compatible of bits)for(const verify of bits){
 const r=M.incident({cause,action,evidence,compatible,verify});const good=evidence&&expected[cause][action]&&!(action==='rollback'&&!compatible);
 assert.equal(r.authorized,evidence);assert.equal(r.mitigated,good);assert.equal(r.resolved,good&&verify);assert.equal(r.history.length,4);
 }
});
test('Design: ledger independente, combinações, capacidade e centavos inteiros',()=>{
 const names=['coordinated','dedup','restoreids','fenced','remote','access','compatible'];
 for(let mask=0;mask<128;mask++)for(let replicas=1;replicas<=4;replicas++)for(const budget of [1,20,25,30,100]){
 const s=Object.fromEntries(names.map((n,i)=>[n,Boolean(mask&(1<<i))]));Object.assign(s,{replicas,budget});const r=M.design(s);
 const ledger=s.coordinated?['A']:['A','B'];const initial=[...ledger];let dup=false,stale=false;
 if(s.remote&&s.access){const ids=new Set(s.dedup&&s.restoreids?initial:[]);if(!s.dedup||!ids.has('A')){ledger.push('A');dup=true;}if(!s.fenced){ledger.push('stale');stale=true;}}
 let balance=1;for(const id of ledger)balance--;
 assert.equal(r.effects,ledger.length);assert.equal(r.stock,balance);assert.equal(r.snapshot.stock,1-initial.length);assert.deepEqual(r.accepted,initial);assert.equal(r.duplicate,dup);assert.equal(r.staleWrite,stale);
 const safe=balance>=0&&new Set(ledger).size===ledger.length&&!stale;
 assert.equal(r.invariant,safe);const good=s.remote&&s.access&&s.compatible?Math.min(replicas*2,6):0;assert.equal(r.served,good);assert.equal(r.bad,6-good);
 const components=[...Array(replicas).fill(500),s.remote?800:200,200],cost=components.reduce((a,b)=>a+b,0);assert.equal(r.cost,cost);assert.equal(r.within,cost<=budget*100);assert.equal(r.ready,s.remote&&s.access&&safe&&good===6&&cost<=budget*100);
 }
});
test('Contraexemplos: sondas boas sem segurança; orçamento e recuperação independentes',()=>{
 const good=M.design();assert.equal(good.ready,true);assert.equal(good.stock,0);assert.equal(good.cost,2500);assert.equal(good.effects,1);
 for(const s of [{restoreids:false},{dedup:false},{fenced:false},{coordinated:false}]){const r=M.design(s);assert.equal(r.served,6);assert.equal(r.invariant,false);assert.equal(r.ready,false);}
 assert.equal(M.design({replicas:2}).bad,2);assert.equal(M.design({budget:20}).within,false);assert.equal(M.design({remote:false}).recoverable,false);
 assert.equal(M.disaster().downtime,7);assert.equal(M.disaster({strategy:'pilot'}).meets,false);
});
test('Entradas estritas; resultados isolados e entradas preservadas',()=>{
 const cases={backup:{flags:['isolated','key','valid','logs'],options:{point:['before','after']}},disaster:{flags:['access'],options:{strategy:['backup','pilot','warm'],scope:['local','remote'],failure:['zone','region']},numbers:{rpo:[0,10],rto:[1,30]}},incident:{flags:['evidence','compatible','verify'],options:{cause:['deploy','capacity','iam'],action:['rollback','scale','grant','restart']}},design:{flags:['coordinated','dedup','restoreids','fenced','remote','access','compatible'],numbers:{replicas:[1,4],budget:[1,100]}}};
 for(const [fn,c]of Object.entries(cases)){
 for(const key of c.flags)for(const v of [null,0,1,'true','',{}])assert.throws(()=>M[fn]({[key]:v}),TypeError);
 for(const [key,opts]of Object.entries(c.options||{})){for(const v of [null,1,true,'invalid',''])assert.throws(()=>M[fn]({[key]:v}),TypeError);for(const value of opts)assert.ok(M[fn]({[key]:value}));}
 for(const [key,[min,max]]of Object.entries(c.numbers||{})){for(const v of [null,true,'',{},min-1,max+1,1.5,NaN,'1.5'])assert.throws(()=>M[fn]({[key]:v}),TypeError);for(const v of [min,max,String(min),String(max)])assert.ok(M[fn]({[key]:v}));}
 const input=Object.freeze({});const first=M[fn](input);first.rows[0][0]='mutated';assert.notEqual(M[fn](input).rows[0][0],'mutated');assert.deepEqual(input,{});
 }
 const r=M.design();r.snapshot.ids.push('X');r.accepted.push('X');assert.deepEqual(M.design().snapshot.ids,['A']);assert.deepEqual(M.design().accepted,['A']);
});
