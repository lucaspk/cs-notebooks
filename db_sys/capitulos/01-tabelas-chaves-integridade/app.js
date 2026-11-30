(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab',{
id:'integrity-demo',title:'Uma tentativa de inserção, três regras',
description:'Cada alteração reinicia Alunos e Matrículas no estado mostrado acima. Compare regras ativas e desativadas; as violações continuam visíveis.',
fields:[{id:'id',label:'ID da nova matrícula',type:'number',value:11,min:1,max:99},{id:'student',label:'aluno_id da nova matrícula',type:'number',value:2,min:1,max:99},{id:'course',label:'Curso da nova matrícula',type:'text',value:'BD'},{id:'enforce',label:'Aplicar as três restrições',type:'checkbox',value:true}],
columns:['Regra / linha','Resultado / ID','Aplicação / aluno','Evidência / curso'],evaluate:IntegrityChapter.evaluate
});
})();
