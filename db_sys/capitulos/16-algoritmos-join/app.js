(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Algoritmos de JOIN",
  "description": "Registre sua previsão e altere uma condição por vez. Cada avaliação reinicia o cenário; a tabela mostra evidências do modelo didático.",
  "fields": [
    {
      "id": "algorithm",
      "label": "Resultado e estratégia em foco",
      "type": "select",
      "value": "hash",
      "options": [
        {
          "value": "nested",
          "label": "Nested loop"
        },
        {
          "value": "hash",
          "label": "Hash em lotes"
        },
        {
          "value": "merge",
          "label": "Merge"
        }
      ]
    },
    {
      "id": "left-repeat",
      "label": "Repetições da base esquerda",
      "type": "number",
      "value": 1,
      "min": 1,
      "max": 4
    },
    {
      "id": "right-repeat",
      "label": "Repetições da base direita",
      "type": "number",
      "value": 1,
      "min": 1,
      "max": 4
    },
    {
      "id": "memory",
      "label": "Registros da direita que cabem no hash",
      "type": "number",
      "value": 3,
      "min": 1,
      "max": 12
    },
    {
      "id": "sorted",
      "label": "Entradas já entregues ordenadas globalmente",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Algoritmo / par",
    "Trabalho / ID esquerdo",
    "Quantidade / ID direito",
    "Hipótese / estratégia"
  ]
};
config.evaluate=DataChapter16.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
