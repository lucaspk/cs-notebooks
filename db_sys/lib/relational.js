(function(root){
'use strict';
function integer(value,min,max,name){if(!Number.isInteger(value)||value<min||value>max)throw new Error(name+': informe um inteiro de '+min+' a '+max+'.');return value;}
function choice(value,options){if(!options.includes(value))throw new Error('Opção inválida: '+value);return value;}
function boolean(value){if(typeof value!=='boolean')throw new Error('Controle deve ser booleano.');return value;}
function schema({candidate='valid',minimum=0,reverse=false}={}){
 choice(candidate,['valid','text-age','negative','duplicate-id','duplicate-row']);integer(minimum,0,21,'Idade mínima');boolean(reverse);
 const options={valid:{id:3,name:'Caio',age:22},'text-age':{id:3,name:'Caio',age:'22'},negative:{id:3,name:'Caio',age:-1},'duplicate-id':{id:1,name:'Caio',age:22},'duplicate-row':{id:1,name:'Ana',age:20}};
 let data=[{id:1,name:'Ana',age:20},{id:2,name:'Bia',age:17},{...options[candidate]}];if(reverse)data.reverse();
 const keys=new Map();for(const row of data)keys.set(row.id,(keys.get(row.id)||0)+1);
 const checks=data.map(row=>({row:{...row},typed:Number.isInteger(row.age),domain:Number.isInteger(row.age)&&row.age>=minimum,key:keys.get(row.id)===1}));
 const valid=checks.every(c=>c.typed&&c.domain&&c.key);
 const distinct=new Set(data.map(row=>JSON.stringify([row.id,row.name,row.age]))).size;
 const rows=checks.map(c=>[`${c.row.id} · ${c.row.name}`,typeof c.row.age==='string'?JSON.stringify(c.row.age):String(c.row.age),`${c.typed?'inteiro':'tipo inválido'}; ${c.domain?'domínio OK':'fora do domínio'}`,c.key?'ID único':'ID repetido']);
 rows.push(['Instância proposta',valid?'Válida':'Inválida',`${data.length} linhas propostas; ${distinct} tuplas distintas`,`Esquema: idade inteira >= ${minimum}; id chave`]);
 return {valid,data,checks,distinct,rows};
}
function select({minimum=18,filter='minimum',projection='course',distinct=false}={}){
 integer(minimum,0,30,'Idade mínima');choice(filter,['minimum','all']);choice(projection,['course','name','full']);boolean(distinct);
 const data=[{id:1,name:'Ana',course:'BD',age:20},{id:2,name:'Bia',course:'SO',age:17},{id:3,name:'Caio',course:'BD',age:20},{id:4,name:'Davi',course:'BD',age:22}];
 const columns=projection==='full'?['id','name','course','age']:[projection];
 const checks=data.map(row=>({id:row.id,keep:filter==='all'||row.age>=minimum}));
 const filtered=data.filter((_,i)=>checks[i].keep);
 const projected=filtered.map(row=>columns.map(c=>row[c]));
 const seen=new Set();const result=projected.filter(row=>{const key=JSON.stringify(row);if(distinct&&seen.has(key))return false;seen.add(key);return true;});
 const sql=`SELECT ${distinct?'DISTINCT ':''}${columns.join(', ')} FROM Alunos${filter==='minimum'?' WHERE age >= '+minimum:''};`;
 const rows=data.map((row,i)=>[`Entrada ${row.id}`,`${row.name} · ${row.course} · ${row.age}`,checks[i].keep?'Passa WHERE':'Não passa WHERE',checks[i].keep?columns.map(c=>row[c]).join(' · '):'—']);
 rows.push(['Consulta',sql,`${filtered.length} após filtro`,`${result.length} linhas no resultado`]);
 result.forEach((row,i)=>rows.push([`Saída ${i+1}`,columns.join(' · '),row.join(' · '),'Ordem apenas de apresentação']));
 return {columns,result,checks,sql,rows};
}
const T='TRUE',F='FALSE',U='UNKNOWN';
function truth(value){choice(value,[T,F,U]);return value;}
function not(value){truth(value);return value===U?U:value===T?F:T;}
function or(a,b){truth(a);truth(b);return a===T||b===T?T:a===U||b===U?U:F;}
function and(a,b){truth(a);truth(b);return a===F||b===F?F:a===U||b===U?U:T;}
function ge(value,limit){return value===null?U:value>=limit?T:F;}
function nulls({predicate='ge',minimum=18,known=false,replacement=20}={}){
 choice(predicate,['ge','not-ge','excluded-middle','is-null','is-not-null','eq-null']);integer(minimum,0,30,'Limiar');boolean(known);integer(replacement,0,30,'Idade informada');
 const data=[{id:1,name:'Ana',age:20},{id:2,name:'Bia',age:known?replacement:null},{id:3,name:'Caio',age:17},{id:4,name:'Davi',age:0}];
 const expressions={ge:`age >= ${minimum}`,'not-ge':`NOT (age >= ${minimum})`,'excluded-middle':`(age >= ${minimum}) OR NOT (age >= ${minimum})`,'is-null':'age IS NULL','is-not-null':'age IS NOT NULL','eq-null':'age = NULL'};
 const checks=data.map(row=>{const comparison=ge(row.age,minimum);const value=predicate==='ge'?comparison:predicate==='not-ge'?not(comparison):predicate==='excluded-middle'?or(comparison,not(comparison)):predicate==='eq-null'?U:predicate==='is-null'?(row.age===null?T:F):(row.age!==null?T:F);return {...row,comparison,value,keep:value===T};});
 const result=checks.filter(row=>row.keep).map(row=>({id:row.id,name:row.name,age:row.age}));
 const rows=checks.map(row=>[`${row.id} · ${row.name}`,row.age===null?'NULL':String(row.age),row.value,row.keep?'Mantida no WHERE':'Descartada no WHERE']);
 rows.push(['Consulta',`WHERE ${expressions[predicate]}`,`${result.length} linhas mantidas`,'Somente TRUE passa']);
 return {checks,result,rows};
}
const api={schema,select,nulls,not,or,and};root.RelationalLab=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
