'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const O=require('./operations.js');
const Components=require('../../_shared/lab-components.js');

test('Wi-Fi: soma de airtime, conservação da carga e enlaces independentes',()=>{
 for(const durations of ['1','1 4 1','20 1','1 2 3 4 5 6'])for(const packets of [1,3,6])for(const overhead of [0,1,5])for(const busy of [0,50,80]){
  const times=durations.split(' ').map(Number),n=times.length;
  const wifi=O.wifi({durations,packets,overhead,busy});
  assert.ok(Math.abs(wifi.total-packets*(times.reduce((a,b)=>a+b,0)+n*overhead)/(1-busy/100))<1e-8);
  assert.equal(wifi.frames.length,n*packets);
  assert.ok(wifi.frames.every((f,i)=>f.end>f.start&&(!i||Math.abs(f.start-wifi.frames[i-1].end)<1e-8)));
  assert.ok(Math.abs(wifi.goodput*wifi.total*1000-n*packets*9600)<1e-8);
  const wired=O.wifi({durations,packets,overhead,busy,medium:'wired'});
  assert.equal(wired.total,Math.max(...times)*packets);
 }
 const r=O.wifi({packets:1});assert.equal(r.total,9);assert.equal(r.frames[2].start,7);assert.equal(r.goodput,3.2);
});
test('STP: árvore conectada para qualquer raiz/falha, flood termina; ciclo físico persiste',()=>{
 for(const root of ['A','B','C'])for(const failed of ['none','AB','AC','BC'])for(const stp of [false,true]){
  const r=O.spanning({root,failed,stp,waves:10});
  if(stp||failed!=='none'){
   assert.equal(r.active.length,2);assert.equal(r.pending,0);assert.equal(r.transmissions,2);
   assert.deepEqual(r.arrivals,{A:0,B:1,C:1});
   const reached=new Set(['A']);for(let i=0;i<3;i++)for(const edge of r.active)if([...edge].some(n=>reached.has(n)))[...edge].forEach(n=>reached.add(n));
   assert.equal(reached.size,3);
  }else{assert.equal(r.pending,2);assert.equal(r.transmissions,20);assert.ok(r.arrivals.A>0);}
 }
 assert.deepEqual(O.spanning({root:'A'}).active,['AB','AC']);
 assert.deepEqual(O.spanning({root:'B'}).active,['AB','BC']);
 assert.deepEqual(O.spanning({root:'C'}).active,['AC','BC']);
 assert.ok(O.spanning({waves:1}).pending>0); // Observation can stop before a finite tree flood finishes.
});
test('CDN: versão antiga enquanto fresca, expiração exata, 304 e bypass sem vazamento compartilhado',()=>{
 const unchanged=O.cdn();assert.deepEqual(unchanged.responses.map(r=>[r.delivered,r.cost]),[['v1',290],['v1',100],['v1',210],['v1',100]]);
 assert.equal(unchanged.originRequests,2);
 const changed=O.cdn({change:true,times:'0 29 30 59 60 61'});
 assert.deepEqual(changed.responses.map(r=>r.delivered),['v1','v1','v1','v1','v2','v2']);
 assert.equal(changed.responses[4].cost,290);
 for(const policy of ['private','no-store']){
  const r=O.cdn({policy});assert.equal(r.originRequests,4);assert.ok(r.responses.every(r=>r.cost===290));
 }
 const zero=O.cdn({ttl:0,times:'0 0 1'});assert.equal(zero.originRequests,3);assert.match(zero.responses[1].result,/304/);
 for(const edge of [1,20,200])for(const origin of [1,100,500]){
  const r=O.cdn({edge,origin});assert.deepEqual(r.responses.map(r=>r.cost),[edge+origin+170,edge+80,edge+origin+90,edge+80]);
 }
});
test('Retry: perda antes/depois, trabalho tardio, partição de retorno e chave estável',()=>{
 for(const failure of ['before','after','delayed','return-down'])for(const attempts of [1,2,3,4])for(const dedupe of [false,true])for(const reuse of [false,true])for(const backoff of [0,100]){
  const r=O.retry({failure,attempts,dedupe,reuse,backoff});
  const sent=failure==='return-down'?attempts:Math.min(attempts,2);
  const executed=sent-(failure==='before'?1:0);
  assert.equal(r.sent,sent);assert.equal(r.effects,dedupe&&reuse?Math.min(1,executed):executed);
  assert.equal(r.known,failure!=='return-down'&&attempts>=2);
  const times=r.events.slice(0,-1).map(row=>row[0]);assert.ok(times.every((t,i)=>!i||t>=times[i-1]));
 }
 const one=O.retry({failure:'delayed',attempts:1});assert.equal(one.effects,1);assert.equal(one.known,false);
 assert.ok(one.events.findIndex(r=>r[2]==='timeout')<one.events.findIndex(r=>r[2]==='commit'));
 assert.deepEqual(O.retry().events.filter(r=>r[2]==='commit').map(r=>r[0]),[10,60]);
 assert.equal(O.retry({backoff:100}).events.find(r=>r[2]==='response')[0],170);
});
test('Design: capacidade independentemente enumerada, portas de cada namespace e gates por caminho',()=>{
 for(let prefix=24;prefix<=30;prefix++){
  // Enumerate the host octets and reserve .1/.2, rather than duplicate the model formula.
  const block=Array.from({length:256},(_,i)=>i).filter(i=>i<2**(32-prefix));
  const available=block.filter(i=>i!==0&&i!==block.length-1&&i!==1&&i!==2).length;
  for(const clients of [1,4,5,50,252,253,300])assert.equal(O.design({prefix,clients}).reachable,clients<=available);
 }
 assert.equal(O.design({prefix:26,clients:50}).capacity,60);
 assert.equal(O.design({publish:false}).failure,'Porta publicada');
 assert.equal(O.design({listen:'loopback'}).failure,'Socket da aplicação');
 assert.equal(O.design({path:'peer',publish:false,inbound:false}).reachable,true);
 assert.equal(O.design({path:'peer',bridge:false}).reachable,false);
 assert.equal(O.design({path:'lan',bridge:false}).reachable,true); // bridge control only toggles peer membership.
 for(const dns of [false,true])for(const publish of [false,true])for(const inbound of [false,true])for(const tls of [false,true])for(const listen of ['all','loopback']){
  assert.equal(O.design({dns,publish,inbound,tls,listen}).reachable,dns&&publish&&inbound&&tls&&listen==='all');
 }
});
test('HTTP/3: vetores de agenda, HOL cruzado só em TCP multiplexado e indisponibilidade UDP',()=>{
 assert.deepEqual(O.http3().results.map(r=>[r.a,r.b]),[[120,160],[120,120],[120,42]]);
 assert.deepEqual(O.http3({loss:false}).results.map(r=>[r.a,r.b]),[[41,81],[41,42],[41,42]]);
 for(const rtt of [5,40,200])for(const recovery of [1,80,400])for(const connections of [1,2]){
  const r=O.http3({rtt,recovery,connections}).results;
  assert.equal(r[2].b,rtt+2);assert.equal(r[0].b,connections===1?r[0].a+rtt:rtt);
  assert.ok(r[1].b>=r[2].b);assert.equal(r[1].a,r[2].a);
 }
 const blocked=O.http3({blocked:true}).results;assert.equal(blocked[2].a,null);assert.equal(blocked[2].b,null);assert.equal(blocked[1].b,120);
});
test('Modelos finais rejeitam entradas fora do contrato',()=>{
 for(const [fn,state] of [['wifi',{durations:''}],['wifi',{durations:'1 -2'}],['wifi',{busy:100}],['wifi',{medium:'x'}],['spanning',{root:'D'}],['spanning',{waves:0}],['cdn',{times:'20 0'}],['cdn',{ttl:-1}],['cdn',{policy:'x'}],['retry',{attempts:0}],['retry',{timeout:20}],['design',{prefix:31}],['design',{listen:'x'}],['http3',{connections:3}]])assert.throws(()=>O[fn](state));
 for(const [fn,key] of [['spanning','stp'],['cdn','change'],['retry','dedupe'],['design','tls'],['http3','loss']])assert.throws(()=>O[fn]({[key]:'false'}));
});
test('Seis apps finais montam com campos aceitos pelo componente real, sem require no browser',()=>{
 const slugs=['26-wifi-meio-compartilhado','27-loop-l2-stp','28-cdn-cache-proximidade','29-falhas-parciais-retry','30-design-rede-minimo','31-http3-quic-essencial'];
 for(const slug of slugs){
  let config;const context=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');c.fields.forEach(f=>Components.field(f));config=c;}}});
  for(const path of ['comp_net/lib/operations.js',...['model.js','app.js'].map(f=>'comp_net/capitulos/'+slug+'/'+f)])vm.runInContext(fs.readFileSync(path,'utf8'),context);
  const state=Object.fromEntries(config.fields.map(f=>[f.id,f.value])),defaults=config.evaluate(state);assert.ok(defaults.length>=3);
  for(const f of config.fields){
   const values=f.type==='checkbox'?[!f.value]:f.type==='select'?f.options.map(o=>o.value):f.type==='text'?(f.id==='times'?['0 30 60']:['1 2 3 4']):[f.min,f.max];
   for(const value of values)assert.ok(config.evaluate({...state,[f.id]:value}).every(row=>row.length===config.columns.length));
  }
  const first=config.fields[0];const alternate={durations:'1 1 1',stp:false,times:'0 30',failure:'before',clients:300,rtt:80}[first.id];
  assert.notDeepEqual(config.evaluate({...state,[first.id]:alternate}),defaults);
 }
});
test('Regressão: todos os labs por componentes têm IDs válidos e os quatro controles corrigidos mudam o resultado',()=>{
 const libraries=['routing','transport','reliability','applications','edge','operations'].map(n=>'comp_net/lib/'+n+'.js');
 let count=0;
 for(const slug of fs.readdirSync('comp_net/capitulos').filter(s=>/^\d\d-/.test(s))){
  const appPath='comp_net/capitulos/'+slug+'/app.js',code=fs.readFileSync(appPath,'utf8');
  if(!code.includes('PlaygroundComponents.mount'))continue;
  let config;const context=vm.createContext({PlaygroundComponents:{mount(host,c){c.fields.forEach(f=>Components.field(f));config=c;}}});
  for(const path of [...libraries,'comp_net/capitulos/'+slug+'/model.js',appPath])vm.runInContext(fs.readFileSync(path,'utf8'),context);
  const state=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));assert.ok(config.evaluate(state).length);count++;
  const corrected={'11':'link-up','12':'return-path','20':'recursive-down','23':'wrong-peer'}[slug.slice(0,2)];
  if(corrected)assert.notDeepEqual(config.evaluate({...state,[corrected]:!state[corrected]}),config.evaluate(state),slug);
 }
 assert.equal(count,23);
});
