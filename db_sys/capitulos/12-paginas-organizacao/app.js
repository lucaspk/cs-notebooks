(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Páginas e organização física",
  "description": "Registre sua previsão e altere uma condição por vez. Cada avaliação reinicia o cenário; a tabela mostra evidências do modelo didático.",
  "fields": [
    {
      "id": "count",
      "label": "Quantidade de registros",
      "type": "number",
      "value": 100,
      "min": 1,
      "max": 500
    },
    {
      "id": "page-size",
      "label": "Tamanho da página em bytes",
      "type": "select",
      "value": 1024,
      "options": [
        {
          "value": 512,
          "label": "512"
        },
        {
          "value": 1024,
          "label": "1024"
        },
        {
          "value": 4096,
          "label": "4096"
        }
      ]
    },
    {
      "id": "record-size",
      "label": "Payload fixo por registro (bytes)",
      "type": "number",
      "value": 60,
      "min": 16,
      "max": 256
    },
    {
      "id": "layout",
      "label": "Organização",
      "type": "select",
      "value": "packed",
      "options": [
        {
          "value": "packed",
          "label": "Registros compactados"
        },
        {
          "value": "scattered",
          "label": "Um registro por página"
        }
      ]
    },
    {
      "id": "access",
      "label": "Método",
      "type": "select",
      "value": "scan",
      "options": [
        {
          "value": "scan",
          "label": "Varredura"
        },
        {
          "value": "direct",
          "label": "Diretório ideal fornecido"
        }
      ]
    },
    {
      "id": "target",
      "label": "ID procurado",
      "type": "number",
      "value": 80,
      "min": 1,
      "max": 500
    },
    {
      "id": "cached",
      "label": "Primeiras páginas já no cache",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 20
    }
  ],
  "columns": [
    "Página / regra",
    "IDs / capacidade",
    "Origem / custo",
    "Resultado / hipótese"
  ]
};
config.evaluate=DataChapter12.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
