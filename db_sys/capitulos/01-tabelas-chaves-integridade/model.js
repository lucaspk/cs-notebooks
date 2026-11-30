(function(root){
'use strict';
const students=Object.freeze([Object.freeze({id:1,name:'Ana'}),Object.freeze({id:2,name:'Bia'})]);
const enrollments=Object.freeze([Object.freeze({id:10,student:1,course:'BD'})]);
function inspect({id=11,student=2,course='BD',enforce=true}={}){
 if(!Number.isInteger(id)||id<1||id>99||!Number.isInteger(student)||student<1||student>99) throw new Error('IDs devem ser inteiros de 1 a 99.');
 if(typeof course!=='string'||course.length>40||typeof enforce!=='boolean') throw new Error('Curso deve ser texto de até 40 caracteres e restrições deve ser booleano.');
 const candidate={id,student,course:course.trim()};
 const checks=[['Chave primária',!enrollments.some(x=>x.id===id),'O ID da matrícula identifica uma única linha.'],['Chave estrangeira',students.some(x=>x.id===student),'O aluno referenciado deve existir em Alunos.'],['Curso preenchido',candidate.course.length>0,'Regra deste esquema: curso não pode ficar vazio.']];
 const accepted=!enforce||checks.every(x=>x[1]);
 const after=accepted?[...enrollments.map(x=>({...x})),candidate]:enrollments.map(x=>({...x}));
 const rows=checks.map(([rule,ok,why])=>[rule,ok?'Satisfeita':'Violada',enforce?'Ativa':'Desativada',why]);
 rows.push(['Inserção',accepted?'Aceita':'Rejeitada',`${enrollments.length} → ${after.length} linhas`,'A tentativa parte sempre do estado inicial.']);
 after.forEach((x,i)=>rows.push([`Matrícula ${i+1}`,`id=${x.id}`,`aluno_id=${x.student}`,`curso=${x.course||'(vazio)'}`]));
 return {accepted,after,checks,rows};
}
const api={inspect,evaluate:state=>inspect(state).rows};
root.IntegrityChapter=api;
if(typeof module!=='undefined'&&module.exports) module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
