const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),M=require('./model.js');
test('Browser clássico: campos reais, defaults, opções e fronteiras',()=>{
 let config;const {field}=require('../../../_shared/lab-components.js');
 const ctx=vm.createContext({PlaygroundComponents:{mount(host,c){assert.equal(host,'#chapter-lab');c.fields.forEach(f=>field(f));config=c;}}});
 for(const file of ['../../lib/logical.js','model.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),ctx);
 const state=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));
 const run=s=>{const rows=config.evaluate(s);assert.ok(rows.length);assert.ok(rows.every(r=>r.length===4));assert.ok(!JSON.stringify(rows).includes('NaN'));assert.equal(JSON.stringify(rows),JSON.stringify(M.evaluate(s)));};
 run(state);for(const f of config.fields)for(const value of f.type==='select'?f.options.map(o=>o.value):f.type==='checkbox'?[false,true]:[f.min,f.max])run({...state,[f.id]:value});
});
