'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('./isolation.js');
test('Breaker: agenda conhecida, observação tardia e referência por tentativas agendadas',()=>{
 const r=M.breaker();assert.equal(r.calls,6);assert.equal(r.blocked,4);assert.equal(r.successes,3);assert.deepEqual(r.events.filter(e=>e.result==='blocked').map(e=>e.t),[2,3,5,6]);
 for(let threshold=1;threshold<=4;threshold++)for(let cooldown=1;cooldown<=6;cooldown++)for(let recover=0;recover<=12;recover++)for(const enabled of [false,true]){
 const actual=M.breaker({threshold,cooldown,recover,ticks:16,enabled});
 // Referência calcula somente os próximos instantes de chamada; não percorre estados do breaker.
 const attempts=[];let at=0,streak=0;
 while(at<16){attempts.push(at);if(at>=recover)streak=0;else streak++;at+=enabled&&streak>=threshold?cooldown:1;}
 assert.deepEqual(actual.events.filter(e=>e.result!=='blocked').map(e=>e.t),attempts);
 assert.equal(actual.successes,attempts.filter(t=>t>=recover).length);assert.equal(actual.calls+actual.blocked,16);
 }
});
test('Bulkheads: lote por conjuntos de slots, sem cancelamento implícito',()=>{
 assert.equal(M.bulkheads().bserved,2);assert.equal(M.bulkheads({mode:'shared'}).bserved,0);
 for(let capacity=3;capacity<=8;capacity++)for(let reserved=1;reserved<=2;reserved++)for(let slow=1;slow<=10;slow++)for(let deadline=1;deadline<=10;deadline++)for(const mode of ['isolated','shared']){
 const r=M.bulkheads({capacity,reserved,slow,deadline,mode});
 const acceptedA=Math.min(4,mode==='shared'?capacity:capacity-reserved),acceptedB=Math.min(2,mode==='shared'?Math.max(0,capacity-4):reserved);
 assert.equal(r.admitted,acceptedA+acceptedB);assert.equal(r.bserved,acceptedB);assert.equal(r.ontime,(slow<=deadline?acceptedA:0)+acceptedB);assert.equal(r.rejected+r.admitted,6);
 }
});
test('Saga: todos os caminhos e compensação parcial com saldo pendente',()=>{
 for(const fail of ['none','payment','shipping'])for(const compensate of [false,true])for(const refundfail of [false,true])for(const retry of [false,true]){
 const r=M.saga({fail,compensate,refundfail,retry}),failed=fail!=='none',charged=fail!=='payment';
 const expected={reserved:!failed||!compensate,charged,shipped:!failed,refunded:fail==='shipping'&&compensate&&(!refundfail||retry),pending:fail==='shipping'&&compensate&&refundfail&&!retry};
 for(const [k,v] of Object.entries(expected))assert.equal(r[k],v,k);
 assert.equal(r.net,expected.charged&&!expected.refunded?10:0);assert.equal(r.status,!failed?'completed':compensate&&r.net===0?'compensated':'incomplete');
 }
 assert.equal(M.saga({retry:false}).pending,true);assert.equal(M.saga({retry:false}).reserved,false);
});
test('Degradação: orçamento por tokens e prioridade por classe',()=>{
 assert.deepEqual([M.degradation().servedcritical,M.degradation().servedoptional],[4,2]);
 for(let budget=1;budget<=24;budget++)for(let critical=1;critical<=8;critical++)for(let optional=0;optional<=8;optional++)for(const mode of ['full','priority','shed']){
 // Oráculo fecha as contas por classe, sem iterar a fila de itens do domínio.
 const c=mode==='full'?Math.min(critical,budget-2*Math.min(optional,Math.floor(budget/2))):Math.min(critical,budget);
 const o=mode==='full'?Math.min(optional,Math.floor(budget/2)):mode==='priority'?Math.min(optional,Math.floor((budget-c)/2)):0;
 const r=M.degradation({budget,critical,optional,mode});assert.equal(r.servedcritical,c);assert.equal(r.servedoptional,o);assert.equal(r.used,c+2*o);assert.equal(r.used+r.remaining,budget);assert.equal(r.rejected+c+o,critical+optional);
 }
});
test('Falhas: domínio comum e folga por capacidade sem independência presumida',()=>{
 for(const placement of ['packed','spread'])for(const failure of ['node','zone','none'])for(const common of [false,true])for(let demand=1;demand<=12;demand++)for(let capacity=1;capacity<=6;capacity++){
 const survivors=common?0:failure==='none'?3:failure==='node'?2:placement==='packed'?0:2;
 const r=M.correlated({placement,failure,common,demand,capacity});assert.equal(r.survivors,survivors);assert.equal(r.available,survivors*capacity);assert.equal(r.served,Math.min(demand,survivors*capacity));assert.equal(r.served+r.rejected,demand);
 }
});
test('Projeto: marcadores por instante e identidades de pedido/evento em ledger independente',()=>{
 for(let deadline=1;deadline<=12;deadline++)for(let retry=3;retry<=12;retry++)for(let ttl=1;ttl<=12;ttl++)for(const atomic of [false,true])for(const inbox of [false,true])for(const relay of [false,true]){
 // Ledger de IDs: a repetição só gera novo pedido se não existe registro válido no instante.
 const markerTimes=atomic?new Set(Array.from({length:ttl},(_,i)=>i+2)):new Set();const orderIds=['pedido-a'];
 if(retry<=deadline&&!markerTimes.has(retry))orderIds.push('pedido-b');
 const publications=orderIds.flatMap(id=>relay?[id,id]:[id]);const consumed=inbox?[...new Set(publications)]:publications;
 const r=M.design({deadline,retry,ttl,atomic,inbox,relay});assert.equal(r.orders,orderIds.length);assert.equal(r.publications,publications.length);assert.equal(r.effects,consumed.length);assert.equal(r.pending,relay?0:orderIds.length);assert.equal(r.safe,orderIds.length===1&&consumed.length===1);assert.equal(r.known,retry<=deadline);
 }
 assert.equal(M.design({ttl:4}).orders,2);assert.equal(M.design({ttl:5}).orders,1);assert.equal(M.design({deadline:5}).known,false);assert.equal(M.design({relay:false}).safe,true);
});
test('Entradas inválidas e isolamento entre avaliações',()=>{
 const invalid={breaker:[{threshold:0},{cooldown:7},{recover:13},{ticks:1.2},{enabled:1}],bulkheads:[{mode:'x'},{capacity:2},{reserved:3},{slow:0},{deadline:11}],saga:[{fail:'x'},{compensate:1},{refundfail:'false'},{retry:null}],degradation:[{mode:'x'},{budget:0},{critical:9},{optional:-1}],correlated:[{placement:'x'},{failure:'x'},{common:1},{capacity:7},{demand:13}],design:[{deadline:0},{retry:2},{ttl:13},{atomic:1},{inbox:null},{relay:'true'}]};
 for(const [fn,cases] of Object.entries(invalid)){for(const c of cases)assert.throws(()=>M[fn](c));const expected=M[fn]();const mutable=M[fn]();mutable.rows[0][0]='alterado';assert.deepEqual(M[fn](),expected);}
});
