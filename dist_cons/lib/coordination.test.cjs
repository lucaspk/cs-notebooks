'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('./coordination.js');
test('Contrato: enumeração de propostas e prefixos de decisão',()=>{
 for(const a of [0,1])for(const b of [0,1])for(const left of ['none','0','1','2'])for(const right of ['none','0','1','2']){
 const r=M.agreement({a,b,left,right});const values=[left,right].filter(v=>v!=='none');
 assert.equal(r.agreed,!(values.includes('0')&&values.includes('1')||values.includes('0')&&values.includes('2')||values.includes('1')&&values.includes('2')));
 const validValues=a===b?[String(a)]:['0','1'];assert.equal(r.valid,values.filter(v=>!validValues.includes(v)).length===0);assert.equal(r.complete,values.length===2);
 }
 assert.equal(M.agreement({left:'none',right:'none'}).agreed,true);assert.equal(M.agreement({left:'none',right:'none'}).complete,false);
});
test('Detector: referência por ticks, empate chegada/timeout e evidência indistinguível',()=>{
 for(let interval=1;interval<=4;interval++)for(let timeout=1;timeout<=8;timeout++)for(let delay=0;delay<=8;delay++)for(let observe=0;observe<=16;observe++)for(const crashed of [false,true]){
 // Agenda mantém mensagens com contagem de ticks; recepção sempre antes da avaliação.
 const inFlight=[],arrivals=[0];let last=0;
 for(let tick=1;tick<=observe;tick++){
 for(const message of inFlight)message.remaining--;
 if(!crashed&&tick%interval===0)inFlight.push({remaining:delay});
 for(let i=inFlight.length-1;i>=0;i--)if(inFlight[i].remaining===0){arrivals.push(tick);last=tick;inFlight.splice(i,1);}
 }
 const r=M.detector({interval,timeout,delay,observe,crashed});assert.equal(r.latest,last);assert.equal(r.age,observe-last);assert.equal(r.suspected,observe-last>=timeout);assert.equal(r.falsepositive,r.suspected&&!crashed);assert.deepEqual(r.received.map(e=>e.arrival),arrivals);assert.equal(r.pending.length,inFlight.length);
 }
 const slow=M.detector(),crash=M.detector({crashed:true});assert.deepEqual(slow.received,crash.received);assert.equal(slow.falsepositive,true);assert.equal(M.detector({observe:6}).suspected,false);
});
test('Eleição: tabela independente de votos/eleitos em partição e reinício',()=>{
 for(const split of [false,true])for(const policy of ['majority','local'])for(const durable of [false,true])for(const restart of [false,true]){
 const r=M.election({split,policy,durable,restart});
 // A segunda candidatura obtém d,e sempre; c só recusa se conserva voto anterior em a.
 const cVotes=split||restart&&!durable?['c','d','e']:['d','e'];
 const expected=policy==='local'?['a','c']:split?['c']:restart&&!durable?['a','c']:['a'];
 assert.deepEqual(r.elected,expected);assert.deepEqual(r.results[0].granted,split?['a','b']:['a','b','c']);assert.deepEqual(r.results[1].granted,cVotes);assert.equal(r.safe,expected.length<=1);
 }
 assert.equal(M.election().safe,true);assert.equal(M.election({split:false,durable:false}).safe,false);
});
test('Quóruns: enumeração de todos os subconjuntos contra limite geral e pares circulares',()=>{
 const sets=Array.from({length:32},(_,mask)=>'abcde'.split('').filter((_,i)=>mask&(1<<i)));
 for(let first=1;first<=5;first++)for(let second=1;second<=5;second++){
 let minimum=5;
 for(const a of sets.filter(s=>s.length===first))for(const b of sets.filter(s=>s.length===second))minimum=Math.min(minimum,a.filter(n=>b.includes(n)).length);
 for(let offset=0;offset<=4;offset++){
 const r=M.quorums({first,second,offset});assert.equal(r.lower,minimum);assert.equal(r.guaranteed,minimum>0);assert.equal(new Set(r.b).size,second);assert.deepEqual(r.a,'abcde'.slice(0,first).split(''));
 const expected='abcdeabcde'.slice(offset,offset+second).split('');assert.deepEqual(r.b,expected);assert.deepEqual(r.intersection,r.a.filter(n=>expected.includes(n)));assert.ok(r.intersection.length>=minimum);
 }
 }
});
test('Leases: replay cronológico de checagem, concessão nova e aplicação',()=>{
 for(let lease=2;lease<=10;lease++)for(let pause=0;pause<=10;pause++)for(let transit=0;transit<=8;transit++)for(const policy of ['once','recheck','authority']){
 let validAtSend=false,accepted=false,value='old',stale=false;
 const sent=1+pause,arrival=sent+transit;
 // Estado inicial antigo; B só escreve quando a nova concessão se torna válida.
 for(let t=0;t<=Math.max(lease,arrival);t++){
 if(t===sent)validAtSend=policy==='once'||t<lease;
 if(t===lease)value='new';
 if(t===arrival&&validAtSend&&(policy!=='authority'||t<lease)){accepted=true;value='old';stale=t>=lease;}
 }
 const r=M.leases({lease,pause,transit,policy});assert.equal(r.clientallows,validAtSend);assert.equal(r.accepted,accepted);assert.equal(r.stale,stale);assert.equal(r.last,value);
 }
 assert.equal(M.leases({pause:0,transit:4,policy:'recheck'}).stale,true);assert.equal(M.leases({pause:0,transit:4,policy:'authority'}).stale,false);
});
test('Fencing: ledger de operações aceitas, TOCTOU e perda do registro durável',()=>{
 const expected={
 'atomic/false/false':[20,2,false,[true,false]],'atomic/false/true':[10,1,true,[true,true]],
 'atomic/true/false':[20,2,false,[true,true]],'atomic/true/true':[20,2,false,[true,true]],
 'split/false/false':[10,2,true,[true,true]],'split/false/true':[10,1,true,[true,true]],
 'split/true/false':[20,2,false,[true,true]],'split/true/true':[20,2,false,[true,true]],
 'none/false/false':[10,2,true,[true,true]],'none/false/true':[10,1,true,[true,true]],
 'none/true/false':[20,2,false,[true,true]],'none/true/true':[20,2,false,[true,true]]};
 for(const [key,[value,max,stale,accepted]] of Object.entries(expected)){
 const [gate,first,lost]=key.split('/'),r=M.fencing({gate,oldfirst:first==='true',forget:lost==='true'});assert.equal(r.value,value,key);assert.equal(r.max,max,key);assert.equal(r.stale,stale,key);assert.deepEqual(r.events.filter(e=>e.kind==='write').map(e=>e.accepted),accepted,key);
 }
});
test('Agenda finita: entrega por ticks, segurança do prefixo e hipótese de estabilização',()=>{
 for(const environment of ['async','eventual'])for(let delay=1;delay<=12;delay++)for(let horizon=1;horizon<=12;horizon++)for(let gst=0;gst<=10;gst++)for(const policy of ['wait','guess']){
 let arrived=null;for(let tick=1;tick<=12;tick++)if(tick===delay||environment==='eventual'&&tick>gst){arrived=tick;break;}
 const delivered=arrived<=horizon,expected=delivered?[0,0]:policy==='guess'?[0,1]:[null,null];
 const r=M.limits({environment,delay,horizon,gst,policy});assert.equal(r.arrival,arrived);assert.deepEqual(r.decisions,expected);assert.equal(r.complete,delivered||policy==='guess');assert.equal(r.agreed,delivered||policy==='wait');
 }
 assert.equal(M.limits().complete,false);assert.equal(M.limits({horizon:6}).complete,true);assert.equal(M.limits({environment:'eventual'}).arrival,3);
});
test('Contratos inválidos e estado novo a cada avaliação',()=>{
 const cases={agreement:[{a:2},{b:-1},{left:0},{right:'3'}],detector:[{interval:0},{timeout:9},{delay:-1},{observe:17},{crashed:1}],election:[{split:1},{policy:'x'},{durable:null},{restart:'true'}],quorums:[{first:0},{second:6},{offset:5}],leases:[{lease:1},{pause:11},{transit:9},{policy:'x'}],fencing:[{gate:'x'},{oldfirst:1},{forget:null}],limits:[{environment:'x'},{delay:0},{horizon:13},{gst:-1},{policy:'x'}]};
 for(const [fn,inputs] of Object.entries(cases)){for(const input of inputs)assert.throws(()=>M[fn](input));const before=M[fn](),mutable=M[fn]();mutable.rows[0][0]='alterado';assert.deepEqual(M[fn](),before);}
 assert.throws(()=>M.detector({delay:NaN}));assert.throws(()=>M.quorums({first:2.5}));
});
