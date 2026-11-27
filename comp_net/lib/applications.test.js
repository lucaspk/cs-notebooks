'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const A=require('./applications.js');
test('HTTP: somas independentes, marcos monotônicos, cache/reuso e semântica de status',()=>{
  for(const reuse of [false,true])for(const cached of [false,true])for(const tls of [false,true])for(const bytes of [0,100000,1000000])for(const status of ['200','404','503']){
    const r=A.http({reuse,cached,tls,bytes,status});
    const first=(reuse?0:(cached?0:30)+40+(tls?40:0))+60;
    assert.equal(r.firstByte,first);assert.equal(r.total,first+bytes*8/10000);
    assert.ok(r.events.every(e=>e.end>=e.start&&e.duration===e.end-e.start));
    assert.ok(r.events.every((e,i)=>!i||e.start===r.events[i-1].end));
    assert.match(r.status,new RegExp(status));
  }
  assert.equal(A.http().firstByte,170);assert.equal(A.http().total,250);
  assert.equal(A.http({reuse:true}).total,140);assert.equal(A.http({bytes:200000}).total,330);
  assert.equal(A.http({processing:200}).total,430);
});
test('DNS: positivo e mudança autoritativa respeitam expiração, sem invalidação instantânea',()=>{
  const e=A.dns({change:true}).events;
  assert.deepEqual(e.map(x=>x.time),[0,0,20,60,60,61]);
  assert.deepEqual(e.filter(x=>x.stage==='Cache do recursor').map(x=>[x.result,x.remaining]),[['192.0.2.20',40],['192.0.2.21',59]]);
  const q=A.dns({times:'0 29 30 59 60',ttl:60,change:true}).events;
  assert.equal(q.find(x=>x.time===30).result,'192.0.2.20');assert.equal(q.at(-1).result,'192.0.2.21');
  assert.ok(q.some(x=>x.time===60&&x.stage.startsWith('Recursor →')));
});
test('DNS: cache negativo min(SOA TTL, MINIMUM), correção e TTL zero',()=>{
  for(const initial of ['nxdomain','nodata']){
    const e=A.dns({initial,change:true,times:'0 20 30 31'}).events;
    assert.equal(e.find(x=>x.time===20).remaining,10);
    assert.equal(e.findLast(x=>x.time===30).result,'192.0.2.21');
    assert.match(e[1].result,initial==='nxdomain'?/NXDOMAIN/:/NODATA/);
    assert.equal(A.dns({initial,negative:300,times:'0 119 120'}).events.find(x=>x.time===119).remaining,1);
  }
  for(const initial of ['answer','nxdomain','nodata']){
    const e=A.dns({initial,ttl:0,negative:0,times:'0 0 1'}).events;
    assert.equal(e.filter(x=>x.stage==='Cache do recursor').length,0);
  }
});
test('DNS: falhas são distintas de inexistência; recursor indisponível não consulta hierarquia',()=>{
  for(const initial of ['servfail','timeout']){
    const e=A.dns({initial,times:'0 20'}).events;
    assert.equal(e.filter(x=>x.stage.startsWith('Recursor →')).length,2);
    assert.ok(!e.some(x=>x.result.includes('NXDOMAIN')));
    const cached=A.dns({initial,times:'0 2 5'}).events;
    assert.equal(cached.find(x=>x.time===2).stage,'Cache do recursor');
    assert.equal(cached.find(x=>x.time===2).remaining,3);
    assert.ok(cached.some(x=>x.time===5&&x.stage.startsWith('Recursor →')));
  }
  const e=A.dns({recursiveDown:true}).events;assert.equal(e.length,4);
  assert.ok(e.every(x=>x.stage==='Stub → recursor'&&x.result.includes('indisponível')));
});
test('HTTP/DNS validam limites, booleanos, enumerações e ordem temporal',()=>{
  assert.throws(()=>A.http({mbps:0}));assert.throws(()=>A.http({status:'__proto__'}));
  assert.throws(()=>A.http({reuse:1}));assert.throws(()=>A.dns({times:'20 0'}));
  assert.throws(()=>A.dns({ttl:-1}));assert.throws(()=>A.dns({initial:'bad'}));
});
test('seis apps clássicos: defaults, variações de controles e tabelas sem require no browser',()=>{
  const slugs=['15-seg-ack-ordem','16-retransmissao-rtt','17-janela-fluxo','18-congestionamento-tcp','19-http-request-response','20-dns-resolucao-cache'];
  for(const slug of slugs){
    let config;const context=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');config=c;}}});
    for(const path of ['comp_net/lib/reliability.js','comp_net/lib/applications.js',...['model.js','app.js'].map(f=>'comp_net/capitulos/'+slug+'/'+f)])vm.runInContext(fs.readFileSync(path,'utf8'),context);
    const state=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));
    const defaults=config.evaluate(state);assert.ok(defaults.length>=3);
    for(const f of config.fields){
      const alternatives={order:['1 3 4 2','1 2 2 3 4'],samples:['100 1900 100'],times:['0 30 60 120']};
      const values=f.type==='checkbox'?[!f.value]:f.type==='select'?f.options.map(o=>o.value):f.type==='text'?alternatives[f.id]:[f.min,f.max];
      for(const value of values)assert.ok(config.evaluate({...state,[f.id]:value}).every(row=>row.length===config.columns.length));
    }
    assert.notDeepEqual(config.evaluate({...state,[config.fields[0].id]:({order:'1 2 3 4',samples:'2000',capacity:1,rtt:80,times:'0 2'})[config.fields[0].id]}),defaults);
  }
});
