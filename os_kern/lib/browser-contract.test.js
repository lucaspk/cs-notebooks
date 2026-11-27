'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const book=path.resolve(__dirname,'..');
const chapters=fs.readdirSync(path.join(book,'capitulos')).filter(x=>/^\d\d-/.test(x)).sort();
const plain=x=>JSON.parse(JSON.stringify(x));

test('31 apps load as classic scripts without Node, retain labels and produce 3-column results',()=>{
 assert.equal(chapters.length,31);
 for(const slug of chapters){
  const dir=path.join(book,'capitulos',slug),html=fs.readFileSync(path.join(dir,'index.html'),'utf8');let config;
  const context=vm.createContext({PlaygroundComponents:{mount:(host,cfg)=>{assert.equal(host,'#chapter-lab');config=cfg;}}});
  // No module, exports, require or browser engine: only pure scripts plus an app wiring stub.
  for(const [,src]of html.matchAll(/<script src="([^"]+)"/g)){
   if(src.includes('_shared'))continue;
   vm.runInContext(fs.readFileSync(path.resolve(dir,src),'utf8'),context,{filename:src});
  }
  assert.ok(config&&config.title,slug);assert.equal(config.columns.length,3,slug);
  const defaults=Object.fromEntries(config.fields.map(f=>[f.id,f.value]));
  assert.ok(config.fields.every(f=>f.label),slug);
  assert.equal(new Set(config.fields.map(f=>f.id)).size,config.fields.length,slug);
  const reference=require(path.join(dir,'model.js'));
  const rows=plain(config.evaluate(defaults));assert.deepEqual(rows,reference.run(defaults).rows,slug);
  assert.ok(rows.length>0,slug);assert.ok(rows.every(row=>row.length===3),slug);
  // Selectors and booleans exercise actual alternate wiring. Inputs with dependent formats are covered by domain tests.
  for(const f of config.fields){
   if(f.type==='select')for(const option of f.options){const r=config.evaluate({...defaults,[f.id]:option.value});assert.ok(Array.isArray(r),slug+' '+f.id);}
   if(f.type==='checkbox'){const r=config.evaluate({...defaults,[f.id]:!f.value});assert.ok(Array.isArray(r),slug+' '+f.id);}
  }
 }
});

test('chapter navigation, example order, unique closed final gabarito and balanced answer positions',()=>{
 const correct={A:0,B:0,C:0,D:0};
 for(const [index,slug]of chapters.entries()){
  const dir=path.join(book,'capitulos',slug),html=fs.readFileSync(path.join(dir,'index.html'),'utf8'),gab=fs.readFileSync(path.join(dir,'GABARITO.md'),'utf8');
  assert.equal((html.match(/<details class="chapter-gabarito"/g)||[]).length,1,slug);
  assert.ok(!/<details class="chapter-gabarito"[^>]*\bopen\b/.test(html),slug);
  assert.ok(html.indexOf('Exemplo trabalhado')<html.indexOf('Previsão —'),slug);
  assert.ok(html.indexOf('<details class="theory"')<html.indexOf('<details class="chapter-gabarito"'),slug);
  assert.ok(html.indexOf('<details class="chapter-gabarito"')<html.indexOf('chapter-bottom-navigation'),slug);
  for(const [,url]of html.matchAll(/(?:src|href)="([^"]+)"/g))if(!/^https?:/.test(url))assert.ok(fs.existsSync(path.resolve(dir,url.split('#')[0])),slug+' '+url);
  const nav=[...html.matchAll(/<nav class="chapter-(?:bottom-)?navigation"[^>]*>(.*?)<\/nav>/g)];assert.equal(nav.length,2,slug);
  const expectedPrev=index?`../${chapters[index-1]}/index.html`:'../../index.html';
  const expectedNext=index+1<chapters.length?`../${chapters[index+1]}/index.html`:'../../index.html';
  for(const [,links]of nav){assert.ok(links.includes(`href="${expectedPrev}"`),slug);assert.ok(links.includes(`href="${expectedNext}"`),slug);}
  const answer=/Correta: ([ABCD])\./.exec(gab);assert.ok(answer,slug);correct[answer[1]]++;
 }
 assert.deepEqual(correct,{A:8,B:8,C:8,D:7});
});
