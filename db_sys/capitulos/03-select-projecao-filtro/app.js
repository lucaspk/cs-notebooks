(function(){
'use strict';
const config={
  "id": "relational-demo",
  "title": "Filtrar linhas e escolher colunas",
  "description": "Altere uma condição por vez e compare sua previsão com as evidências. Cada avaliação parte dos dados apresentados no contexto.",
  "fields": [
    {
      "id": "minimum",
      "label": "Limiar age >=",
      "type": "number",
      "value": 18,
      "min": 0,
      "max": 30
    },
    {
      "id": "filter",
      "label": "Condição WHERE",
      "type": "select",
      "value": "minimum",
      "options": [
        {
          "value": "minimum",
          "label": "Filtrar pela idade mínima"
        },
        {
          "value": "all",
          "label": "Sem WHERE — todas as linhas"
        }
      ]
    },
    {
      "id": "projection",
      "label": "Colunas SELECT",
      "type": "select",
      "value": "course",
      "options": [
        {
          "value": "course",
          "label": "course"
        },
        {
          "value": "name",
          "label": "name"
        },
        {
          "value": "full",
          "label": "id, name, course, age"
        }
      ]
    },
    {
      "id": "distinct",
      "label": "Aplicar DISTINCT às colunas selecionadas",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Etapa / linha",
    "Entrada / consulta / colunas",
    "Filtro / valor",
    "Projeção / síntese"
  ]
};
config.evaluate=SelectChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
