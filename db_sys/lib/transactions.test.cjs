const {test}=require('node:test'),assert=require('node:assert/strict');const m=require('./transactions.js');
test('atomicidade conserva saldo confirmado sob todas as interrupções; autocommit mostra parcial',()=>{
 for(let amount=1;amount<=150;amount++)for(const mode of ['transaction','autocommit'])for(const failure of ['none','after-debit','after-credit']){
 const out=m.atomicity({amount,mode,failure});
 const expected=amount>100||mode==='transaction'&&failure!=='none'?[100,50]:failure==='after-debit'?[100-amount,50]:[100-amount,50+amount];
 assert.deepEqual(out.persisted,expected);assert.equal(out.committed,amount<=100&&failure==='none');
 if(mode==='transaction')assert.equal(out.persisted.reduce((a,b)=>a+b),150);
 }
});
test('históricos de isolamento têm expectativas independentes por cenário e contrato',()=>{
 const levels=['read-uncommitted','read-committed','snapshot','serializable'];
 const cases={dirty:{key:'read',values:[40,100,100,100],anomaly:[true,false,false,false]},nonrepeat:{key:'second',values:[120,120,100,100],anomaly:[true,true,false,false]},'lost-update':{key:'final',values:[80,80,90,70],anomaly:[true,true,false,false]},'write-skew':{key:'b',values:[0,0,0,1],anomaly:[true,true,true,false]}};
 for(const [scenario,c] of Object.entries(cases))for(let i=0;i<levels.length;i++){
 const out=m.isolation({scenario,level:levels[i]});assert.equal(out.result[c.key],c.values[i]);assert.equal(out.anomaly,c.anomaly[i]);
 }
 assert.equal(m.isolation({scenario:'lost-update',level:'snapshot'}).aborted,true);assert.equal(m.isolation({scenario:'lost-update',level:'snapshot'}).retry,false);
 assert.equal(m.isolation({scenario:'write-skew',level:'serializable'}).retry,true);
});
test('locks distinguem contenção de ciclo e liberam recursos da vítima',()=>{
 for(const order of ['same','opposite'])for(const resolve of ['abort','none']){
 const out=m.locks({order,resolve});assert.equal(out.deadlock,order==='opposite');
 if(order==='same'){assert.deepEqual(out.states.map(t=>t.state),['committed','committed']);assert.ok(out.rows.some(row=>row[2].startsWith('Espera')));}
 else if(resolve==='abort'){assert.deepEqual(out.states.map(t=>t.state),['committed','aborted']);assert.equal(out.resolved,true);}
 else {assert.deepEqual(out.states.map(t=>t.state),['running','running']);assert.equal(out.resolved,false);assert.deepEqual(out.owner,{A:'T1',B:'T2'});}
 if(order==='same'||resolve==='abort')assert.deepEqual(out.owner,{});
 }
});
test('MVCC seleciona último commit visível, preserva escrita própria e retém versão necessária',()=>{
 const versions=[{time:0,value:100},{time:5,value:120}];
 for(const mode of ['statement','transaction'])for(const start of [2,6])for(const writer of ['committed','active','aborted'])for(const own of [false,true])for(const oldest of [2,6]){
 const out=m.mvcc({mode,start,writer,own,oldest});const committed=writer==='committed'?versions:versions.slice(0,1);
 const at=t=>committed.filter(v=>v.time<=t).at(-1).value;
 assert.equal(out.first,at(start));assert.equal(out.second,own?150:at(mode==='transaction'?start:8));
 assert.equal(out.conflict,own&&writer==='committed'&&start===2);
 assert.equal(out.reclaimOld,writer==='committed'&&start===6&&oldest===6);
 if(writer!=='committed')assert.equal(out.reclaimOld,false);
 }
});
test('transações rejeitam configurações inválidas e não compartilham estado',()=>{
 const cases=[[m.atomicity,[{amount:0},{amount:151},{mode:'x'},{failure:'x'}]],[m.isolation,[{scenario:'x'},{level:'repeatable-read'}]],[m.locks,[{order:'x'},{resolve:'x'}]],[m.mvcc,[{start:5},{oldest:0},{own:1},{writer:'x'},{mode:'x'}]]];
 for(const [fn,invalid] of cases){for(const state of invalid)assert.throws(()=>fn(state));const first=fn();first.rows.length=0;assert.ok(fn().rows.length);}
});
