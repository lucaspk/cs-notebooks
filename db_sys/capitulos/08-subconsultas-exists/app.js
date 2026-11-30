(function(){
'use strict';
const config={
  "id": "query-demo",
  "title": "Subconsultas e EXISTS",
  "description": "Preveja o resultado e altere uma condição por vez. Cada avaliação parte dos dados iniciais; a tabela apresenta evidências do modelo, sem executar um banco.",
  "fields": [
    {
      "id": "mode",
      "label": "Pergunta",
      "type": "select",
      "value": "exists",
      "options": [
        {
          "value": "exists",
          "label": "EXISTS — ao menos um par"
        },
        {
          "value": "not-exists",
          "label": "NOT EXISTS — nenhum par"
        },
        {
          "value": "join",
          "label": "JOIN — produzir os pares"
        }
      ]
    },
    {
      "id": "correlated",
      "label": "Correlacionar matrícula ao aluno externo",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "course",
      "label": "Curso procurado",
      "type": "select",
      "value": "BD",
      "options": [
        {
          "value": "BD",
          "label": "BD"
        },
        {
          "value": "SO",
          "label": "SO"
        },
        {
          "value": "ZZ",
          "label": "ZZ — inexistente"
        }
      ]
    },
    {
      "id": "extra",
      "label": "Acrescentar outra matrícula de Ana em BD",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Aluno externo",
    "Matrículas encontradas",
    "Existência / consulta",
    "Linhas produzidas / regra"
  ]
};
config.evaluate=QueryChapter08.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
