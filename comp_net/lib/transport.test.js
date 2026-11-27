'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const T=require('./transport.js');

test('ICMP: tipo/emissor e observação para combinações independentes de ida e retorno',()=>{
  for(const ttl of [1,2,3,64,255]) for(const route of [false,true]) for(const echo of [false,true]) for(const feedback of [false,true]) for(const returnPath of [false,true]) {
    const r=T.icmp({ttl,route,echo,feedback,returnPath});
    const expected=ttl===1 ? [11,0,'R1'] : !route ? [3,0,'R1'] : ttl===2 ? [11,0,'R2'] : echo ? [0,0,'B'] : null;
    assert.deepEqual(r.generated?[r.generated.type,r.generated.code,r.generated.node]:null,expected);
    assert.equal(!!r.received,!!expected&&feedback&&returnPath);
    assert.equal(r.delivered,ttl>=3&&route);
    if(!r.received) assert.match(r.observation,/Timeout/);
  }
});
test('timeout é ambíguo; resposta de eco e mensagem de erro são evidências distintas',()=>{
  const noEcho=T.icmp({echo:false}), noReturn=T.icmp({returnPath:false}), suppressed=T.icmp({feedback:false});
  assert.equal(noEcho.observation,noReturn.observation);
  assert.equal(noEcho.observation,suppressed.observation);
  assert.equal(noEcho.generated,null);
  assert.equal(noReturn.generated.type,0);
  assert.equal(T.icmp({ttl:2}).received.type,11);
  assert.equal(T.icmp({route:false}).received.code,0);
  assert.equal(T.icmp().received.node,'B');
});
test('UDP: cada IP/porta seleciona receptor, preservando agenda, perdas e duplicatas',()=>{
  const schedules={normal:[1,2,3],reverse:[3,2,1],duplicate:[2,1,2,3]};
  const apps={'192.0.2.20:9000':'Telemetria A','192.0.2.20:9001':'Métricas A','192.0.2.21:9000':'Telemetria B'};
  for(const destination of ['192.0.2.20','192.0.2.21','192.0.2.22']) for(const port of [1,9000,9001,9002,65535]) for(const order of Object.keys(schedules)) for(let lost=0;lost<=3;lost++) {
    const r=T.udp({destination,port,order,lost});
    const expected=schedules[order].filter(id=>id!==lost), app=apps[destination+':'+port];
    assert.deepEqual(r.arrivals,expected);
    assert.deepEqual(r.deliveries.map(d=>d.id),app?expected:[]);
    assert.ok(r.deliveries.every(d=>d.app===app&&d.payload==='amostra-'+d.id));
  }
  const a=T.udp();a.sockets[0].app='mutado';a.receiver.app='mutado';assert.equal(T.udp().receiver.app,'Telemetria A');
});
test('TCP: estados após perda em cada ponto e recuperação sem novo SYN do cliente no ACK perdido',()=>{
  const expected={none:['ESTABLISHED','ESTABLISHED'],syn:['SYN-SENT','LISTEN'],synack:['SYN-SENT','SYN-RECEIVED'],ack:['ESTABLISHED','SYN-RECEIVED']};
  for(const loss of Object.keys(expected)) {
    const p=T.tcp({loss});assert.deepEqual([p.client,p.server],expected[loss]);
    const recovered=T.tcp({loss,retry:true});assert.equal(recovered.established,true);
    assert.ok(recovered.events.filter(e=>e.segment.includes('SYN,ACK')).every(e=>e.segment==='S → C: SYN,ACK seq=500 ack=101'));
  }
  const r=T.tcp({loss:'ack',retry:true});
  assert.equal(r.events.filter(e=>e.segment==='C → S: SYN seq=100').length,1);
  assert.equal(r.events.filter(e=>e.segment==='S → C: SYN,ACK seq=500 ack=101').length,2);
  assert.equal(r.events.filter(e=>e.segment==='C → S: ACK seq=101 ack=501').length,2);
  const pending=T.tcp({loss:'ack',close:true});assert.equal(pending.server,'SYN-RECEIVED');assert.ok(!pending.events.some(e=>e.segment.includes('FIN')));
});
test('TCP: sem listener há RST apenas se SYN chega; listener não é conexão',()=>{
  for(const loss of ['none','syn','synack','ack']) for(const retry of [false,true]) {
    const p=T.tcp({loss,retry,listening:false});
    const reached=loss!=='syn'||retry;
    assert.equal(p.client,reached?'CLOSED':'SYN-SENT');
    assert.equal(p.server,'CLOSED');
    assert.equal(p.events.some(e=>e.segment.includes('RST')),reached);
    assert.ok(!p.events.some(e=>e.segment.includes('SYN,ACK')));
  }
});
test('TCP: fechamento separa direções, confirma FIN e mantém TIME-WAIT antes de CLOSED',()=>{
  for(const loss of ['none','syn','synack','ack']) {
    const p=T.tcp({loss,retry:true,close:true});assert.equal(p.closed,true);
    const events=p.events;
    const firstFin=events.findIndex(e=>e.segment==='C → S: FIN,ACK seq=101 ack=501');
    assert.equal(events[firstFin].client,'FIN-WAIT-1');
    assert.equal(events[firstFin].server,'ESTABLISHED');
    assert.equal(events[firstFin+1].server,'CLOSE-WAIT');
    assert.equal(events[firstFin+1].segment,'S → C: ACK seq=501 ack=102');
    assert.ok(events.some(e=>e.client==='TIME-WAIT'&&e.server==='LAST-ACK'&&e.segment.endsWith('ack=502')));
    assert.deepEqual([events.at(-2).client,events.at(-2).server],['TIME-WAIT','CLOSED']);
    assert.ok(events.length<=16);
  }
});
test('validação rejeita fronteiras e tipos inválidos sem coerção silenciosa',()=>{
  for(const ttl of [0,256,1.5,NaN]) assert.throws(()=>T.icmp({ttl}));
  for(const port of [0,65536,2.5]) assert.throws(()=>T.udp({port}));
  assert.throws(()=>T.udp({destination:'bad'}));assert.throws(()=>T.udp({order:'__proto__'}));
  assert.throws(()=>T.icmp({returnPath:1}));assert.throws(()=>T.tcp({loss:'bad'}));assert.throws(()=>T.tcp({retry:'true'}));
});
test('três apps clássicos sem require: defaults e variações de todos os controles',()=>{
  for(const slug of ['12-icmp-diagnostico','13-udp-portas-demux','14-tcp-handshake-estados']) {
    let config;
    const context=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');config=c;}}});
    for(const path of ['comp_net/lib/routing.js','comp_net/lib/transport.js',...['model.js','app.js'].map(f=>'comp_net/capitulos/'+slug+'/'+f)]) vm.runInContext(fs.readFileSync(path,'utf8'),context);
    const state=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));
    const rows=config.evaluate(state);assert.ok(rows.length>=3);
    for(const f of config.fields) {
      const values=f.type==='checkbox'?[!f.value]:f.type==='select'?f.options.map(o=>o.value):[f.min,f.max];
      for(const value of values) assert.ok(config.evaluate({...state,[f.id]:value}).every(row=>row.length===config.columns.length));
    }
    if(slug.startsWith('12'))assert.match(config.evaluate({...state,returnPath:false}).at(-1)[1],/Timeout/);
    if(slug.startsWith('13'))assert.notDeepEqual(config.evaluate({...state,port:9001}),rows);
    if(slug.startsWith('14'))assert.equal(config.evaluate({...state,visible:0}).length,1);
  }
});
