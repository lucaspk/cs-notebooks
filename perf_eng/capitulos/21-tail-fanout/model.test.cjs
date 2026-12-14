const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),M=require('./model.js');
 test('Browser clássico: campos reais, defaults, opções e fronteiras',()=>{
 let config;const {field}=require('../../../_shared/lab-components.js');
 const ctx=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');c.fields.forEach(f=>field(f));config=c;}}});
 for(const file of ['../../lib/service.js','model.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),ctx);
 const state=Object.fromEntries(config.fields.map(f=>[f.id,f.type==='select'?String(f.value):f.value]));
 const run=s=>{const rows=config.evaluate(s);assert.ok(rows.length);assert.ok(rows.every(r=>r.length===4));assert.ok(!JSON.stringify(rows).includes('NaN'));return JSON.stringify(rows);};
 assert.equal(run(state),JSON.stringify(M.evaluate(state)));
 for(const f of config.fields){const vals=f.type==='select'?f.options.map(o=>String(o.value)):f.type==='checkbox'?[false,true]:f.type==='text'?['A','A,B,A,C,A']:[f.min,f.max];
 for(const value of vals){const s={...state,[f.id]:value};if('retained' in s&&s.retained>s.allocation)s.retained=s.allocation;if('tail' in s&&s.tail<s.fast)s.tail=s.fast;run(s);}}
 });
