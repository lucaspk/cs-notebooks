const {test}=require('node:test'),assert=require('node:assert/strict');const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {field}=require('../../_shared/lab-components.js');
test('seis apps clássicos, selects como strings, campos reais e controles ativos',()=>{
 const cases=[['21-serializabilidade',{schedule:'serial',policy:'serializable'}],['22-wal-durabilidade',{stable:3,flush:'none',enforce:false}],['23-checkpoint-recuperacao',{end:4,checkpoint:'4',flush:true}],['24-backup-restauracao',{base:'0',target:'4',available:4,gap:3,verified:false}],['25-replicacao-introducao',{received:4,applied:3,policy:'receipt',route:'primary',token:1,wait:true}],['26-design-banco-minimo',{stock:3,quantity:2,atomic:true,unique:false,retry:true,index:false}]];
 for(const [slug,changes] of cases){let config;
  const context=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');config=c;assert.equal(new Set(c.fields.map(f=>f.id)).size,c.fields.length);c.fields.forEach(f=>field(f));}}});
  const dir=path.resolve(__dirname,'../capitulos',slug);
  for(const file of [path.join(__dirname,'recovery-design.js'),path.join(dir,'model.js'),path.join(dir,'app.js')])vm.runInContext(fs.readFileSync(file,'utf8'),context);
  const defaults=Object.fromEntries(config.fields.map(f=>[f.id,f.type==='select'?String(f.value):f.value]));
  assert.ok(config.evaluate(defaults).every(row=>row.length===4),slug);
  for(const [key,value] of Object.entries(changes)){let base={...defaults};
   if(slug.startsWith('22')&&key==='enforce')base.stable=0;
   if(slug.startsWith('25')&&key==='token')base.wait=true;
   if(slug.startsWith('26')&&key==='unique')Object.assign(base,{stock:3,atomic:true,retry:true});
   assert.notEqual(JSON.stringify(config.evaluate({...base,[key]:value})),JSON.stringify(config.evaluate(base)),slug+' '+key);
  }
  for(const f of config.fields){const variants=f.type==='select'?f.options.map(o=>String(o.value)):f.type==='checkbox'?[true,false]:[f.min,f.max];for(const value of variants)assert.doesNotThrow(()=>config.evaluate({...defaults,[f.id]:value}),slug+' '+f.id+' '+value);}
 }
});
