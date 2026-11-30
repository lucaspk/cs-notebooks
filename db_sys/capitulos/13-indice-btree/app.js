(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Índice B+ tree",
  "description": "Registre sua previsão e altere uma condição por vez. Cada avaliação reinicia o cenário; a tabela mostra evidências do modelo didático.",
  "fields": [
    {
      "id": "count",
      "label": "Número de chaves consecutivas",
      "type": "number",
      "value": 64,
      "min": 8,
      "max": 128
    },
    {
      "id": "fanout",
      "label": "Máximo de filhos por página interna",
      "type": "select",
      "value": 4,
      "options": [
        {
          "value": 2,
          "label": "2"
        },
        {
          "value": 4,
          "label": "4"
        },
        {
          "value": 8,
          "label": "8"
        }
      ]
    },
    {
      "id": "low",
      "label": "Início inclusivo",
      "type": "number",
      "value": 30,
      "min": 1,
      "max": 128
    },
    {
      "id": "width",
      "label": "Largura: fim = início + largura",
      "type": "number",
      "value": 5,
      "min": 0,
      "max": 16
    }
  ],
  "columns": [
    "Etapa",
    "Página / chaves",
    "Tipo / custo",
    "Regra"
  ]
};
config.evaluate=DataChapter13.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
