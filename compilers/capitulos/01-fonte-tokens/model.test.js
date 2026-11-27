const {test}=require('node:test');const assert=require('node:assert/strict');const {core:C}=require('./model.js');
test('maior identificador, operador duplo e posição de eof não confundem contagem e caracteres',()=>{
 const tokens=C.lex('let letter=12; // x');assert.deepEqual(tokens.map(t=>t.kind),['let','id','=','num',';','eof']);assert.equal(tokens[1].text,'letter');assert.equal(tokens[3].at,11);assert.equal(tokens.at(-1).at,19);assert.deepEqual(C.lex('print x==12;').map(t=>t.kind),['print','id','==','num',';','eof']);
});
