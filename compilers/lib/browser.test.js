const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');
const book=path.resolve(__dirname,'..');
function load(slug){
 let config;const context=vm.createContext({PlaygroundComponents:{mount(selector,c){assert.equal(selector,'#chapter-lab');config=c;}}});
 for(const file of ['lib/compiler.js','lib/machines.js','lib/labs.js','capitulos/'+slug+'/model.js','capitulos/'+slug+'/app.js'])vm.runInContext(fs.readFileSync(path.join(book,file),'utf8'),context,{filename:file});
 const state=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));return {context,config,state};
}
const chapters=fs.readdirSync(path.join(book,'capitulos')).filter(s=>/^\d\d-/.test(s)).sort();
for(const slug of chapters)test('scripts clássicos, configuração e evidência do laboratório '+slug,()=>{
 const {context,config,state}=load(slug);assert.equal(typeof context.require,'undefined');assert.equal(config.columns.length,3);assert.ok(config.fields.length>0);assert.equal(new Set(config.fields.map(f=>f.id)).size,config.fields.length);assert.ok(config.fields.every(f=>f.label));
 const rows=config.evaluate(state);assert.ok(rows.length>0);assert.ok(rows.every(r=>Array.isArray(r)&&r.length===3),slug);
 // Evidência diferenciada por fenômeno, sem montar um navegador real.
 const all=JSON.stringify(rows);
 if(slug==='01-fonte-tokens')assert.match(all,/letter/);
 if(slug==='02-lexico-erros')assert.match(all,/posição 16/);
 if(slug==='08-funcoes-chamadas')assert.match(all,/fat=24/);
 if(slug==='14-lacos-otimizacao')assert.match(all,/total=15/);
 if(slug==='17-convencao-chamada')assert.match(all,/obtido=50/);
 if(slug==='19-relocacao-linking')assert.match(all,/7,103,9/);
 if(slug==='22-pipeline-integrado'){assert.match(all,/Concordância/);assert.match(all,/sim nesta entrada/);assert.match(all,/\[6\]/);}
 const html=fs.readFileSync(path.join(book,'capitulos',slug,'index.html'),'utf8');assert.equal((html.match(/class="chapter-gabarito"/g)||[]).length,1);assert.ok(html.indexOf('class="chapter-gabarito"')>html.indexOf('Limites e aprofundamento'));assert.doesNotMatch(html,/<details class="chapter-gabarito"[^>]*\bopen/);
});
test('controles de risco mudam a evidência e não executam código do host',()=>{
 const hoist=load('14-lacos-otimizacao');assert.match(JSON.stringify(hoist.config.evaluate({n:0,divisor:0,strategy:'unguarded'})),/divisão por zero/);assert.doesNotMatch(JSON.stringify(hoist.config.evaluate({n:0,divisor:0,strategy:'guarded'})),/divisão por zero/);
 const call=load('17-convencao-chamada');assert.match(JSON.stringify(call.config.evaluate({...call.state,preserve:false})),/obtido=16/);
 const dynamic=load('20-linking-dinamico-loader');assert.match(JSON.stringify(dynamic.config.evaluate({...dynamic.state,version:'incompatible'})),/ausente/);
 const pipe=load('22-pipeline-integrado');assert.throws(()=>pipe.config.evaluate({...pipe.state,source:'process.exit();'}),/léxico/);
});
