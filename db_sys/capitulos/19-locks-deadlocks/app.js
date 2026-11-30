(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Locks e deadlocks",
  "description": "Registre sua previsão e altere uma condição por vez. Cada avaliação reinicia o cenário; a tabela mostra evidências do modelo didático.",
  "fields": [
    {
      "id": "order",
      "label": "Ordem de T2",
      "type": "select",
      "value": "opposite",
      "options": [
        {
          "value": "opposite",
          "label": "B depois A — oposta a T1"
        },
        {
          "value": "same",
          "label": "A depois B — ordem comum"
        }
      ]
    },
    {
      "id": "resolve",
      "label": "Resolução de ciclo",
      "type": "select",
      "value": "abort",
      "options": [
        {
          "value": "abort",
          "label": "Abortar T2 e liberar locks"
        },
        {
          "value": "none",
          "label": "Manter impasse para observar"
        }
      ]
    }
  ],
  "columns": [
    "Passo",
    "Transação",
    "Evento / estado",
    "Dependência / decisão"
  ]
};
config.evaluate=DataChapter19.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
