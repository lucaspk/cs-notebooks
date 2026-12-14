const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('./model.js');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
test('exemplos trabalhados e inversão do ranking pela ordem',()=>{
 const clean=M.inspect({drift:0});assert.equal(clean.stats.A.mean,10);assert.equal(clean.stats.B.mean,8);assert.equal(clean.speedup,1.25);
 const alternating=M.inspect();assert.equal(alternating.stats.A.mean,17);assert.equal(alternating.stats.B.mean,16);
 const blocked=M.inspect({order:'blocked'});assert.equal(blocked.stats.A.mean,13.5);assert.equal(blocked.stats.B.mean,17.5);assert.ok(blocked.speedup<1);
 assert.equal(M.inspect({drift:2}).speedup,1,'alternar não elimina a deriva');
});
test('todas as cargas/ordens: médias contra somas analíticas independentes',()=>{
 for(let count=4;count<=20;count++)for(const workload of ['small','large'])for(const order of ['alternating','blocked'])for(let drift=0;drift<=2;drift++)for(const warmup of [false,true])for(const overhead of [0,10]){
  const r=M.inspect({count,workload,order,drift,warmup,overhead}),work=workload==='small'?1:4,kept=warmup?count:count-2;
  for(const [version,base,index] of [['A',10,0],['B',8,1]]){
   // Mean of an arithmetic progression of retained global positions.
   const start=warmup?0:2,last=count-1;
   const meanPosition=order==='alternating'?start+last+index:(start+last)/2+index*count;
   const expected=base*work+overhead+drift*meanPosition+(warmup?40/count:0);
   assert.ok(Math.abs(r.stats[version].mean-expected)<1e-10);
   assert.equal(r.stats[version].count,kept);assert.equal(r.samples.filter(s=>s.version===version&&s.cold).length,2);
  }
  assert.equal(r.samples.length,2*count);assert.equal(r.speedup,r.stats.A.mean/r.stats.B.mean);
 }
});
test('aquecimento, instrumentação e resultados independentes',()=>{
 const cold=M.inspect({drift:0,count:4,warmup:true});assert.equal(cold.stats.A.mean,20);assert.equal(cold.stats.B.mean,18);
 const many=M.inspect({drift:0,count:20,warmup:true});assert.equal(many.stats.A.mean,12);assert.equal(many.stats.B.mean,10);
 const measured=M.inspect({drift:0,overhead:10});assert.equal(measured.stats.A.mean-measured.stats.B.mean,2);assert.ok(measured.speedup<1.25);
 const baseline=JSON.stringify(M.inspect());const first=M.inspect();first.samples[0].elapsed=999;first.rows[0][0]='bad';first.stats.A.mean=0;assert.equal(JSON.stringify(M.inspect()),baseline);
 for(const state of [{count:3},{count:21},{count:4.5},{drift:-1},{overhead:11},{warmup:'false'},{workload:'invalid'},{order:'random'}])assert.throws(()=>M.inspect(state));
});
test('app clássico sem require, campos reais, selects string e todos os controles',()=>{
 const {field}=require('../../../_shared/lab-components.js');let config;const ctx=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');config=c;c.fields.forEach(f=>field(f));}}});
 for(const file of ['model.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),ctx);
 const defaults=Object.fromEntries(config.fields.map(f=>[f.id,f.type==='select'?String(f.value):f.value]));assert.ok(config.evaluate(defaults).every(r=>r.length===4));
 const changes={count:20,workload:'large',order:'blocked',drift:0,warmup:true,overhead:10};
 for(const [key,value]of Object.entries(changes))assert.notEqual(JSON.stringify(config.evaluate({...defaults,[key]:value})),JSON.stringify(config.evaluate(defaults)),key);
 for(const f of config.fields)for(const value of f.type==='select'?f.options.map(o=>String(o.value)):f.type==='checkbox'?[false,true]:[f.min,f.max])assert.doesNotThrow(()=>config.evaluate({...defaults,[f.id]:value}));
});
