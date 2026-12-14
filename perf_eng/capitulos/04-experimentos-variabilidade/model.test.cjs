const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),M=require('./model.js');
test('04: exemplo publicado e app clássico sem require, campos e fronteiras',()=>{
 assert.equal(M.inspect().difference,0);assert.equal(M.inspect({order:'balanced'}).difference,4);

 let config;const {field}=require('../../../_shared/lab-components.js');
 const ctx=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');c.fields.forEach(f=>field(f));config=c;}}});
 for(const file of ['../../lib/measurement.js','model.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),ctx);

 assert.equal(new Set(config.fields.map(f=>f.id)).size,config.fields.length);
 const defaults=Object.fromEntries(config.fields.map(f=>[f.id,f.type==='select'?String(f.value):f.value]));
 assert.equal(JSON.stringify(config.evaluate(defaults)),JSON.stringify(M.evaluate(defaults)));
 const run=state=>{const rows=config.evaluate(state);assert.ok(rows.length>0);assert.ok(rows.every(r=>r.length===4));assert.ok(!JSON.stringify(rows).includes('NaN'));return JSON.stringify(rows);};
 const variations={count:12,service:20,workers:4,window:200,errors:2,p:100,samples:'20,30,100',pairs:6,order:'balanced',drift:0,noise:2,pre:30,a:100,b:100,post:40,mode:'serial',factor:4,fraction:20,overhead:20,budget:60,rate:100,cpu:20,io:30,cores:2,devices:2,gap:0,arrival:'burst',spread:6,placement:'late'};
 for(const f of config.fields){
  let base={...defaults};
  // A change of order can only affect variable services; keep this dependency explicit.
  if(f.id==='placement')base.spread=6;
  const value=variations[f.id];assert.notEqual(value,undefined,f.id);
  assert.notEqual(run({...base,[f.id]:value}),run(base),'controle ativo: '+f.id);
  const limits=f.type==='select'?f.options.map(o=>String(o.value)):f.type==='text'?['','0,0.5,10000']:[f.min,f.max];
  for(let endpoint of limits){
   if(f.id==='errors')endpoint=Math.min(endpoint,defaults.count);
   if(f.id==='spread')endpoint=Math.min(endpoint,defaults.service-1);
   run({...defaults,[f.id]:endpoint});
  }
 }
});
