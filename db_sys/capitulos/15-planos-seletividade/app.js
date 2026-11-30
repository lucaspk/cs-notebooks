(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Planos, estatísticas e seletividade",
  "description": "Registre sua previsão e altere uma condição por vez. Cada avaliação reinicia o cenário; a tabela mostra evidências do modelo didático.",
  "fields": [
    {
      "id": "actual",
      "label": "Seletividade real (%)",
      "type": "number",
      "value": 10,
      "min": 0,
      "max": 100
    },
    {
      "id": "estimate",
      "label": "Seletividade estimada (%)",
      "type": "number",
      "value": 1,
      "min": 0,
      "max": 100
    },
    {
      "id": "layout",
      "label": "Localidade dos resultados",
      "type": "select",
      "value": "scattered",
      "options": [
        {
          "value": "scattered",
          "label": "Espalhados: até uma página por linha"
        },
        {
          "value": "clustered",
          "label": "Agrupados: 10 por página"
        }
      ]
    },
    {
      "id": "random",
      "label": "Peso por página de dados no índice",
      "type": "number",
      "value": 4,
      "min": 1,
      "max": 10
    },
    {
      "id": "covering",
      "label": "Índice cobre a consulta",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Cenário / regra",
    "Linhas / plano",
    "Páginas / custo",
    "Comparação"
  ]
};
config.evaluate=DataChapter15.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
