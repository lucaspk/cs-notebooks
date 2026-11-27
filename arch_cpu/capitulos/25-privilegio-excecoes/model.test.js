'use strict';
const {test}=require('node:test');const A=require('node:assert/strict');const M=require('./model.js');
test('privilégio: call não eleva; control falha usuário e é permitido kernel',()=>{A.equal(M.privilege('user','call').mode,'user');A.equal(M.privilege('user','call').trapped,false);A.equal(M.privilege('user','control').kind,'exceção de privilégio');A.equal(M.privilege('kernel','control').trapped,false);A.equal(M.privilege('user','timer').kind,'interrupção assíncrona');A.equal(M.privilege('user','divide').kind,'exceção síncrona');});
