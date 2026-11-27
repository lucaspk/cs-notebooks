'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const R = require('./routing.js');

test('IPv4 e fronteiras /0, /1, /25, /31, /32 sem sinal ou overflow', () => {
  assert.equal(R.ip('255.255.255.255'), 4294967295);
  assert.equal(R.subnet('255.255.255.255', 0).network, '0.0.0.0');
  assert.equal(R.subnet('255.255.255.255', 0).last, '255.255.255.255');
  assert.equal(R.subnet('200.1.2.3', 1).network, '128.0.0.0');
  assert.equal(R.subnet('10.0.1.130', 25).network, '10.0.1.128');
  assert.equal(R.subnet('10.0.1.130', 25).mask, '255.255.255.128');
  assert.equal(R.subnet('10.0.1.131', 31).network, '10.0.1.130');
  assert.equal(R.subnet('10.0.1.131', 32).size, 1);
  for (const value of ['1.2.3', '1.2.3.256', '01.2.3.4', '-1.2.3.4', '1.2.3.4 ', '1e1.2.3.4']) assert.throws(() => R.ip(value));
  for (const prefix of [-1, 33, 2.5, NaN]) assert.throws(() => R.subnet('1.2.3.4', prefix));
});

test('blocos e LPM contra comparação independente de strings de bits', () => {
  const binary = ip => ip.split('.').map(v => Number(v).toString(2).padStart(8, '0')).join('');
  const routes = Array.from({ length: 33 }, (_, prefix) => ({cidr: '173.18.129.235/' + prefix, via: prefix}));
  const addresses = ['0.0.0.0','255.255.255.255','173.18.129.235','173.18.129.234'];
  for(let bit=0;bit<32;bit++) {
    const chars=binary('173.18.129.235').split(''); chars[bit]=chars[bit]==='0'?'1':'0';
    addresses.push(chars.join('').match(/.{8}/g).map(x=>parseInt(x,2)).join('.'));
  }
  for(const address of addresses) {
    const matches=routes.filter(r=>{const [base,p]=r.cidr.split('/');return binary(address).slice(0,+p)===binary(base).slice(0,+p);});
    const expected=Math.max(...matches.map(r=>r.via));
    for(const order of [routes,[...routes].reverse()]) assert.equal(R.lookup(address, order).winner.via,expected);
    for(const route of routes) assert.equal(R.contains(address,route.cidr).matches,matches.includes(route));
  }
});

test('LPM exige correspondência; padrão opcional e empate estável explícito', () => {
  const routes=[{cidr:'0.0.0.0/0',via:'default'},{cidr:'10.0.0.0/8',via:'wide'},{cidr:'10.0.1.0/24',via:'lan'},{cidr:'10.0.1.128/25',via:'half'}];
  assert.equal(R.lookup('10.0.1.127', routes).winner.via,'lan');
  assert.equal(R.lookup('10.0.1.128', routes).winner.via,'half');
  assert.equal(R.lookup('192.0.2.20',routes).winner.via,'default');
  assert.equal(R.lookup('192.0.2.20',routes.slice(1)).winner,null);
  assert.equal(R.lookup('10.0.1.130',[...routes,routes[3]]).winner.index,3);
  assert.throws(()=>R.contains('1.2.3.4','10.0.0.0/-1'));
});

test('decisão local, remoto, próprio host e gateway inválido', () => {
  assert.equal(R.localDecision().nextHop,'10.0.0.1');
  assert.equal(R.localDecision({prefix:16}).nextHop,'10.0.1.20');
  assert.equal(R.localDecision({gateway:'10.0.2.1'}).nextHop,null);
  assert.equal(R.localDecision({gateway:'10.0.0.10'}).nextHop,null);
  assert.equal(R.localDecision({destination:'10.0.0.10'}).nextHop,null);
});

test('trajeto mantém IPs, switch preserva quadro e cada roteador consome um TTL', () => {
  for(let ttl=1;ttl<=255;ttl++) {
    const p=R.packetPath({ttl});
    assert.ok(p.steps.every(s=>s.source==='10.0.0.10'&&s.destination==='192.0.2.20'));
    assert.equal(p.steps[0].ttl,p.steps[1].ttl);
    assert.equal(p.steps[0].macDestination,p.steps[1].macDestination);
    if(ttl<=2) assert.match(p.status,new RegExp('TTL expirado em R'+ttl));
    else {
      assert.equal(p.status,'Entregue a B');
      assert.deepEqual(p.steps.map(s=>s.ttl),[ttl,ttl,ttl-1,ttl-2,ttl-2]);
      assert.deepEqual(p.steps.filter(s=>s.node==='R1'||s.node==='R2').map(s=>s.macSource),['R1-trânsito','R2-LAN']);
    }
  }
  assert.equal(R.packetPath({route:false}).status,'Sem rota em R1');
  assert.equal(R.packetPath({linkUp:false}).status,'Perda no enlace R1–R2');
  assert.equal(R.packetPath({ttl:1,linkUp:false}).status,'TTL expirado em R1');
  assert.throws(()=>R.packetPath({ttl:0}));
});

test('scripts clássicos sem require: defaults e variações de controles em VM', () => {
  const slugs=['09-sub-rede-roteador','10-tabela-roteamento-lpm','11-caminho-pacote-hop'];
  for(const slug of slugs) {
    let config;
    const context=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');config=c;}}});
    for(const path of ['comp_net/lib/routing.js',...['model.js','app.js'].map(f=>'comp_net/capitulos/'+slug+'/'+f)]) vm.runInContext(fs.readFileSync(path,'utf8'),context);
    const initial=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));
    const defaults=config.evaluate(initial);
    assert.ok(defaults.length);
    for(const f of config.fields) {
      const values=f.type==='checkbox'?[!f.value]:f.type==='number'?[f.min,f.max]:['192.0.2.20','10.0.1.127'];
      for(const value of values) assert.ok(config.evaluate({...initial,[f.id]:value}).every(row=>row.length===config.columns.length));
    }
    if(slug.startsWith('09')) assert.notDeepEqual(config.evaluate({...initial,prefix:16}),defaults);
    if(slug.startsWith('10')) assert.notDeepEqual(config.evaluate({...initial,specific:false}),defaults);
    if(slug.startsWith('11')) {
      assert.notDeepEqual(config.evaluate({...initial,ttl:2}),defaults);
      assert.equal(config.evaluate({...initial,visible:0}).length,1);
      assert.match(config.evaluate({...initial,visible:5}).at(-1)[1],/Entregue/);
    }
  }
});
