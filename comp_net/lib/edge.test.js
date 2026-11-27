'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const E=require('./edge.js');
test('DHCP: contrato de uso, renovação, rebinding, expiração e conflito',()=>{
 for(const lease of [8,9,80,160,799,800]){
  const up=E.dhcp({lease});assert.equal(up.expires,lease*1.5);assert.equal(up.usable,true);
  assert.equal(up.events.filter(r=>r[2]==='DHCPREQUEST unicast')[0][0],lease/2);
  const broadcast=E.dhcp({lease,service:'unicast-blocked'});assert.equal(broadcast.expires,lease*1.875);
  assert.equal(broadcast.events.find(r=>r[2]==='DHCPREQUEST broadcast')[0],lease*.875);
  const down=E.dhcp({lease,service:'down'});assert.equal(down.usable,false);assert.equal(down.events.at(-1)[0],lease);
  assert.match(down.events.at(-1)[3],/Cessar uso/);
  for(const service of ['up','unicast-blocked','down']){
   const bad=E.dhcp({lease,service,conflict:true});assert.equal(bad.usable,false);assert.equal(bad.expires,null);
   assert.equal(bad.events.at(-1)[2],'DHCPDECLINE');assert.ok(!bad.events.some(r=>r[1]==='BOUND'));
  }
 }
 assert.deepEqual(E.dhcp().events.slice(0,4).map(r=>r[2]),['DHCPDISCOVER','DHCPOFFER','DHCPREQUEST','DHCPACK']);
});
test('NAT: unicidade, capacidade finita, tradução reversa, limite de expiração e regra estática independente',()=>{
 for(let clients=1;clients<=4;clients++)for(let capacity=1;capacity<=4;capacity++)for(const idle of [0,29,30,31,90]){
  const r=E.nat({clients,capacity,idle});const count=idle<30?Math.min(clients,capacity):0;
  assert.equal(r.mappings.length,count);assert.equal(new Set(r.mappings.map(m=>m.port)).size,count);
  assert.equal(new Set(r.mappings.map(m=>m.local)).size,count);
  assert.equal(r.events.filter(row=>row[2]==='Sem porta livre').length,Math.max(0,clients-capacity));
  assert.equal(r.target,idle<30?'192.0.2.10:5000':null);
  for(const forward of [false,true])assert.equal(E.nat({clients,capacity,idle,unsolicited:true,forward}).target,forward?'192.0.2.50:80':null);
 }
 assert.equal(E.nat({forward:true}).target,'192.0.2.10:5000');
});
test('Firewall: tabela de verdade da política, entrada prematura, tupla remota e expiração',()=>{
 for(const idle of [0,29,30,90])for(const outbound of [false,true])for(const wrongPeer of [false,true])for(const service of [false,true]){
  const r=E.firewall({idle,outbound,wrongPeer,service,early:true});
  assert.equal(r.accepted,outbound&&!wrongPeer&&idle<30);assert.equal(r.tracked,outbound&&idle<30);
  assert.equal(r.serviceAccepted,service);assert.match(r.events[0][3],/^DROP/);
  assert.ok(r.events.every(row=>row.length===4));
 }
});
test('TLS: identidade obrigatória, registro adulterado não entregue e honestidade fora da garantia',()=>{
 for(const trusted of [false,true])for(const name of [false,true])for(const valid of [false,true])for(const tamper of [false,true])for(const malicious of [false,true]){
  const r=E.tls({trusted,name,valid,tamper,malicious});const identity=trusted&&name&&valid;
  assert.equal(r.authenticated,identity);assert.equal(r.connected,identity);assert.equal(r.confidential,identity);
  assert.equal(r.delivered,identity&&!tamper);
  if(!identity)assert.ok(!r.events.some(row=>row[0]==='Registro de aplicação'));
  const plain=E.tls({mode:'plain',trusted,name,valid,tamper,malicious});assert.equal(plain.authenticated,false);assert.equal(plain.confidential,false);assert.equal(plain.delivered,true);
 }
 assert.match(E.tls({tamper:true}).events.find(r=>r[0]==='Registro de aplicação')[1],/Falha/);
});
test('IPv6: vetores independentes de representação, compressão e validação',()=>{
 const vectors=[['::','00000000000000000000000000000000'],['::1','00000000000000000000000000000001'],['2001:db8:1::20','20010db8000100000000000000000020'],['FE80::1','fe800000000000000000000000000001'],['1:2:3:4:5:6:7:8','00010002000300040005000600070008'],['ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff','ffffffffffffffffffffffffffffffff']];
 for(const [text,hex] of vectors){assert.equal(E.ipv6Number(text),BigInt('0x'+hex));assert.equal(E.expanded(E.ipv6Number(text)).replaceAll(':',''),hex);}
 // Every possible zero-run position, including single-group ::, round-trips an independent full form.
 for(let start=0;start<8;start++)for(let count=1;count<=8-start;count++){
  const groups=Array.from({length:8},(_,i)=>i>=start&&i<start+count?'0':(i+1).toString(16));
  const compressed=groups.slice(0,start).join(':')+'::'+groups.slice(start+count).join(':');
  assert.equal(E.ipv6Number(compressed),BigInt('0x'+groups.map(g=>g.padStart(4,'0')).join('')));
 }
 for(const bad of ['',':1','1:','1:::2','1::2::3','1:2:3','1:2:3:4:5:6:7:8:9','1:2:3:4:5:6:7::8','12345::1','fe80::1%en0','::ffff:192.0.2.1','gggg::1'])assert.throws(()=>E.ipv6Number(bad),bad);
});
test('IPv6: próximo salto, fronteira /64, descoberta de vizinho e contador de roteador',()=>{
 for(const destination of ['2001:db8:1::20','2001:db8:1:0:ffff:ffff:ffff:ffff','2001:db8:2::20','2001:db8:1:1::20','fe80::20'])for(const router of [false,true])for(const cache of [false,true])for(const neighbor of [false,true])for(const hop of [1,2,255]){
  const onLink=['2001:db8:1::20','2001:db8:1:0:ffff:ffff:ffff:ffff','fe80::20'].includes(destination);
  const r=E.ipv6({destination,router,cache,neighbor,hop});assert.equal(r.onLink,onLink);
  assert.equal(r.delivered,(onLink||router)&&(cache||neighbor)&&(onLink||hop>1));
  if(!onLink&&router)assert.equal(r.next,'fe80:0000:0000:0000:0000:0000:0000:0001');
  assert.equal(r.events.some(row=>row[0]==='Neighbor Solicitation'),(onLink||router)&&!cache);
 }
 const local=E.ipv6().events.find(row=>row[0]==='Neighbor Solicitation');assert.equal(local[1],'ff02::1:ff00:0020');
 const remote=E.ipv6({destination:'2001:db8:2::20'}).events.find(row=>row[0]==='Neighbor Solicitation');assert.equal(remote[1],'ff02::1:ff00:0001');
 assert.equal(E.ipv6({destination:'2001:db8:1::abcd:ef12'}).events.find(row=>row[0]==='Neighbor Solicitation')[1],'ff02::1:ffcd:ef12');
 for(const bad of ['::','::1','ff02::1','2001:db8:1::10'])assert.throws(()=>E.ipv6({destination:bad}));
});
test('Entradas inválidas rejeitadas sem coerção silenciosa',()=>{
 for(const [fn,state] of [['dhcp',{lease:0}],['dhcp',{service:'x'}],['nat',{clients:5}],['nat',{capacity:0}],['nat',{idle:-1}],['firewall',{idle:1.5}],['tls',{mode:'x'}],['ipv6',{hop:0}]])assert.throws(()=>E[fn](state));
 for(const [fn,key] of [['dhcp','conflict'],['nat','forward'],['firewall','outbound'],['tls','trusted'],['ipv6','cache']])assert.throws(()=>E[fn]({[key]:1}));
});
test('Cinco apps clássicos sem require: defaults, controles, tabelas e efeito observável',()=>{
 const slugs=['21-dhcp-atribuicao','22-nat-tabela-conexao','23-firewall-estado','24-tls-confidencialidade','25-ipv6-essencial'];
 for(const slug of slugs){
  let config;const context=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');config=c;}}});
  for(const path of ['comp_net/lib/edge.js',...['model.js','app.js'].map(f=>'comp_net/capitulos/'+slug+'/'+f)])vm.runInContext(fs.readFileSync(path,'utf8'),context);
  const state=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));const rows=config.evaluate(state);assert.ok(rows.length>=3);
  const first=config.fields[0];const alternate={lease:160,clients:4,idle:30,mode:'plain',destination:'2001:db8:2::20'}[first.id];
  assert.notDeepEqual(config.evaluate({...state,[first.id]:alternate}),rows);
  for(const f of config.fields){
   assert.ok(f.label);const values=f.type==='checkbox'?[!f.value]:f.type==='select'?f.options.map(o=>o.value):f.type==='text'?['2001:db8:2::20','FE80::abcd']:[f.min,f.max];
   for(const value of values){const changed=config.evaluate({...state,[f.id]:value});assert.ok(changed.every(row=>row.length===config.columns.length));}
  }
 }
});
