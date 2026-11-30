(function(root){
'use strict';
function option(value,allowed){if(!allowed.includes(value))throw new Error('Opção inválida.');return value;}
function integer(value,min,max){if(!Number.isInteger(value)||value<min||value>max)throw new Error(`Informe inteiro de ${min} a ${max}.`);return value;}
function bool(value){if(typeof value!=='boolean')throw new Error('Controle deve ser booleano.');return value;}
function students(){return [{id:1,name:'Ana'},{id:2,name:'Bia'},{id:3,name:'Caio'}];}
function enrollments(extra){const rows=[{id:10,student:1,course:'BD'},{id:11,student:1,course:'SO'},{id:12,student:2,course:'BD'}];if(extra)rows.push({id:13,student:1,course:'BD'});return rows;}
function join({mode='key',extra=false,course='all'}={}){
 option(mode,['key','cross']);bool(extra);option(course,['all','BD']);
 const left=students(),right=enrollments(extra).filter(e=>course==='all'||e.course===course);
 const result=[];for(const a of left)for(const e of right)if(mode==='cross'||a.id===e.student)result.push({student:a.id,name:a.name,enrollment:e.id,course:e.course,owner:e.student});
 const counts=left.map(a=>({id:a.id,count:result.filter(r=>r.student===a.id).length}));
 const rows=result.map(r=>[`${r.student} · ${r.name}`,`matrícula ${r.enrollment} · aluno_id ${r.owner}`,r.course,r.student===r.owner?'Par correspondente':'Par sem vínculo de aluno']);
 counts.forEach(c=>rows.push([`Contagem aluno ${c.id}`,String(c.count),'linhas produzidas',mode==='cross'?'Produto cartesiano':'Pares por chave']));
 rows.push(['Total',String(result.length),`${left.length} alunos × ${right.length} matrículas candidatas`,'IDs de matrícula distintos não eliminam a repetição de aluno']);
 return {result,counts,rows};
}
function outer({placement='on',minimum=60}={}){
 option(placement,['on','where','none']);integer(minimum,0,100);
 const grades=[{id:10,student:1,grade:80},{id:11,student:1,grade:40},{id:12,student:2,grade:null}];
 const accepts=e=>e.grade!==null&&e.grade>=minimum;const joined=[];
 for(const a of students()){
 const matches=grades.filter(e=>e.student===a.id&&(placement!=='on'||accepts(e)));
 if(matches.length)matches.forEach(e=>joined.push({student:a.id,name:a.name,enrollment:e.id,grade:e.grade}));
 else joined.push({student:a.id,name:a.name,enrollment:null,grade:null});
 }
 const result=joined.filter(e=>placement!=='where'||accepts(e));
 const rows=joined.map(e=>[`${e.student} · ${e.name}`,e.enrollment===null?'NULL estendido':`matrícula ${e.enrollment}`,e.grade===null?'NULL':String(e.grade),placement==='where'&&!accepts(e)?'Descartada por WHERE':e.enrollment===null?'Preservada sem par no ON':'Preservada com par']);
 rows.push(['Resultado',`${result.length} linhas`,result.map(r=>r.student).join(', ')||'Nenhum aluno',placement==='none'?'Sem filtro de nota':`nota >= ${minimum} em ${placement.toUpperCase()}`]);
 return {joined,result,rows};
}
function aggregate({filter=false,minimum=10,having=1,group='team'}={}){
 bool(filter);integer(minimum,0,30);integer(having,0,4);option(group,['team','all']);
 const source=[{id:1,team:'A',value:10},{id:2,team:'A',value:null},{id:3,team:'A',value:20},{id:4,team:'B',value:5},{id:5,team:'B',value:null},{id:6,team:'C',value:null}];
 const filtered=source.filter(r=>!filter||(r.value!==null&&r.value>=minimum));
 const groups=new Map();if(group==='all')groups.set('Todos',[]);
 for(const row of filtered){const key=group==='all'?'Todos':row.team;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(row);}
 const summaries=[...groups].map(([team,items])=>{const known=items.filter(r=>r.value!==null);const sum=known.length?known.reduce((n,r)=>n+r.value,0):null;return {team,count:items.length,known:known.length,sum,avg:known.length?sum/known.length:null};});
 const result=summaries.filter(r=>r.count>=having);
 const rows=source.map(r=>[`Venda ${r.id} · ${r.team}`,r.value===null?'NULL':String(r.value),'WHERE',filtered.some(x=>x.id===r.id)?'Passa':'Descartada']);
 summaries.forEach(r=>rows.push([`Grupo ${r.team}`,`COUNT(*)=${r.count}; COUNT(valor)=${r.known}`,`SUM=${r.sum===null?'NULL':r.sum}; AVG=${r.avg===null?'NULL':Number(r.avg.toFixed(3))}`,r.count>=having?'Passa HAVING':'Descartado por HAVING']));
 rows.push(['Resultado',`${result.length} grupos`,`${filtered.length} linhas após WHERE`,`HAVING COUNT(*) >= ${having}`]);
 return {filtered,summaries,result,rows};
}
function exists({mode='exists',correlated=true,course='BD',extra=false}={}){
 option(mode,['exists','not-exists','join']);bool(correlated);option(course,['BD','SO','ZZ']);bool(extra);
 const right=enrollments(extra);const evidence=students().map(a=>({...a,matches:right.filter(e=>e.course===course&&(!correlated||e.student===a.id)).map(e=>e.id)}));
 const result=[];for(const a of evidence){const repetitions=mode==='join'?a.matches.length:mode==='exists'?(a.matches.length?1:0):(a.matches.length?0:1);for(let i=0;i<repetitions;i++)result.push({id:a.id,name:a.name});}
 const rows=evidence.map(a=>[`${a.id} · ${a.name}`,a.matches.join(', ')||'Nenhuma',mode==='not-exists'?(a.matches.length?'FALSE':'TRUE'):(a.matches.length?'TRUE':'FALSE'),`${result.filter(r=>r.id===a.id).length} linhas de saída`]);
 rows.push(['Consulta',mode,correlated?'Correlacionada por aluno_id = id':'Subconsulta independente do aluno externo',`curso = ${course}`]);
 rows.push(['Resultado',`${result.length} linhas`,result.map(r=>r.name).join(', ')||'Vazio','EXISTS testa existência; JOIN produz pares']);
 return {evidence,result,rows};
}
function paginate({method='offset',change='insert',order='total',reverse=false,size=2}={}){
 option(method,['offset','cursor']);option(change,['none','insert','delete']);option(order,['total','score']);bool(reverse);integer(size,1,3);
 const original=[{id:1,score:10},{id:2,score:20},{id:3,score:20},{id:4,score:30},{id:5,score:40}];
 const compare=(a,b)=>a.score-b.score||(order==='total'?a.id-b.id:reverse?b.id-a.id:a.id-b.id);
 const first=[...original].sort(compare).slice(0,size);const last=first[first.length-1];
 let current=original.map(r=>({...r}));if(change==='insert')current.push({id:6,score:15});if(change==='delete')current=current.filter(r=>r.id!==1);current.sort(compare);
 const eligible=current.filter(r=>r.score>last.score||(order==='total'&&r.score===last.score&&r.id>last.id));
 const second=method==='offset'?current.slice(size,size*2):eligible.slice(0,size);
 const repeated=second.filter(r=>first.some(p=>p.id===r.id)).map(r=>r.id);
 const tiedSkipped=method==='cursor'&&order==='score'?current.filter(r=>r.score===last.score&&!first.some(p=>p.id===r.id)).map(r=>r.id):[];
 const rows=first.map(r=>['Página 1',String(r.id),String(r.score),'Antes da mudança']);
 current.forEach(r=>rows.push(['Estado na página 2',String(r.id),String(r.score),'Após a mudança']));
 second.forEach(r=>rows.push(['Página 2',String(r.id),String(r.score),first.some(p=>p.id===r.id)?'ID repetido entre páginas':'ID ainda não exibido']));
 rows.push(['Fronteira',method==='offset'?`OFFSET ${size}`:order==='total'?`(score,id) > (${last.score},${last.id})`:`score > ${last.score}`,`LIMIT ${size}`,order==='total'?'ORDER BY score, id':'ORDER BY score: empates sem garantia']);
 rows.push(['Diagnóstico',`Repetidos: ${repeated.join(', ')||'nenhum'}`,`Empatados pulados pelo cursor: ${tiedSkipped.join(', ')||'nenhum'}`,'Sem snapshot entre as páginas']);
 return {first,current,second,repeated,tiedSkipped,rows};
}
function normalize({layout='flat',action='update',complete=false,decomposition='safe'}={}){
 option(layout,['flat','split']);option(action,['update','delete','insert']);bool(complete);option(decomposition,['safe','unsafe']);
 const original=[{student:1,course:'BD',teacher:'Lia'},{student:2,course:'BD',teacher:'Lia'},{student:1,course:'SO',teacher:'Rui'}];
 const flat=original.map(r=>({...r}));const courses=[{course:'BD',teacher:'Lia'},{course:'SO',teacher:'Rui'}];let links=original.map(({student,course})=>({student,course}));let rejected=false;
 if(action==='update'){
 if(layout==='flat'){for(const row of flat)if(row.course==='BD'&&(complete||row.student===1))row.teacher='Nina';}
 else courses.find(r=>r.course==='BD').teacher='Nina';
 }else if(action==='delete'){
 if(layout==='flat'){const i=flat.findIndex(r=>r.course==='SO');flat.splice(i,1);}else links=links.filter(r=>r.course!=='SO');
 }else if(layout==='flat')rejected=true;else courses.push({course:'REDES',teacher:'Ivo'});
 const result=layout==='flat'?flat:links.map(r=>({...r,teacher:courses.find(c=>c.course===r.course).teacher}));
 const conflicts=[...new Set(result.map(r=>r.course))].filter(c=>new Set(result.filter(r=>r.course===c).map(r=>r.teacher)).size>1);
 // Decompositions are evaluated on the original valid relation, independently of the selected mutation.
 const a=[...new Map(original.map(r=>[JSON.stringify([r.student,r.course]),{student:r.student,course:r.course}])).values()];
 const b=decomposition==='safe'?[...new Map(original.map(r=>[r.course,{course:r.course,teacher:r.teacher}])).values()]:[...new Map(original.map(r=>[JSON.stringify([r.student,r.teacher]),{student:r.student,teacher:r.teacher}])).values()];
 const reconstructed=[];for(const x of a)for(const y of b)if(decomposition==='safe'?x.course===y.course:x.student===y.student)reconstructed.push({...x,teacher:y.teacher});
 const spurious=reconstructed.filter(r=>!original.some(o=>o.student===r.student&&o.course===r.course&&o.teacher===r.teacher));
 const rows=result.map(r=>['Fato de matrícula',`${r.student} · ${r.course}`,r.teacher,'Após operação']);
 if(layout==='split')courses.forEach(r=>rows.push(['Catálogo de cursos',r.course,r.teacher,'Independente de matrícula']));
 rows.push(['Operação',rejected?'Rejeitada: falta aluno para a chave':action,layout==='flat'?'Tabela única':'Matrículas + Cursos',`Conflitos curso → docente: ${conflicts.join(', ')||'nenhum'}`]);
 rows.push(['Decomposição (base original)',decomposition==='safe'?'(aluno,curso) + (curso,docente)':'(aluno,curso) + (aluno,docente)',`${reconstructed.length} linhas reconstruídas`,`${spurious.length} tuplas espúrias`]);
 reconstructed.forEach(r=>rows.push(['JOIN da decomposição',`${r.student} · ${r.course}`,r.teacher,spurious.some(s=>s.student===r.student&&s.course===r.course&&s.teacher===r.teacher)?'Tupla espúria':'Tupla original']));
 return {result,courses:layout==='split'?courses:null,rejected,conflicts,reconstructed,spurious,rows};
}
const api={join,outer,aggregate,exists,paginate,normalize};root.QueryDesignLab=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
