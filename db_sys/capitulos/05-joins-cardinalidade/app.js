(function(){
'use strict';
const config={
  "id": "query-demo",
  "title": "JOIN e cardinalidade",
  "description": "Preveja o resultado e altere uma condição por vez. Cada avaliação parte dos dados iniciais; a tabela apresenta evidências do modelo, sem executar um banco.",
  "fields": [
    {
      "id": "mode",
      "label": "Combinação",
      "type": "select",
      "value": "key",
      "options": [
        {
          "value": "key",
          "label": "JOIN por a.id = e.aluno_id"
        },
        {
          "value": "cross",
          "label": "CROSS JOIN — todos os pares"
        }
      ]
    },
    {
      "id": "extra",
      "label": "Acrescentar matrícula 13: Ana em BD",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "course",
      "label": "Matrículas candidatas",
      "type": "select",
      "value": "all",
      "options": [
        {
          "value": "all",
          "label": "Todos os cursos"
        },
        {
          "value": "BD",
          "label": "Somente curso BD"
        }
      ]
    }
  ],
  "columns": [
    "Aluno",
    "Matrícula / dono",
    "Curso / quantidade",
    "Evidência"
  ]
};
config.evaluate=QueryChapter05.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
