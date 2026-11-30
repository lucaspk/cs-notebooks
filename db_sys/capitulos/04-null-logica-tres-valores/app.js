(function(){
'use strict';
const config={
  "id": "relational-demo",
  "title": "Três valores lógicos diante do WHERE",
  "description": "Altere uma condição por vez e compare sua previsão com as evidências. Cada avaliação parte dos dados apresentados no contexto.",
  "fields": [
    {
      "id": "predicate",
      "label": "Predicado WHERE",
      "type": "select",
      "value": "ge",
      "options": [
        {
          "value": "ge",
          "label": "age >= limiar"
        },
        {
          "value": "not-ge",
          "label": "NOT (age >= limiar)"
        },
        {
          "value": "excluded-middle",
          "label": "(age >= limiar) OR NOT (age >= limiar)"
        },
        {
          "value": "is-null",
          "label": "age IS NULL"
        },
        {
          "value": "is-not-null",
          "label": "age IS NOT NULL"
        },
        {
          "value": "eq-null",
          "label": "age = NULL"
        }
      ]
    },
    {
      "id": "minimum",
      "label": "Limiar da comparação",
      "type": "number",
      "value": 18,
      "min": 0,
      "max": 30
    },
    {
      "id": "known",
      "label": "Informar idade antes ausente de Bia",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "replacement",
      "label": "Idade de Bia quando informada",
      "type": "number",
      "value": 20,
      "min": 0,
      "max": 30
    }
  ],
  "columns": [
    "Pessoa",
    "Idade",
    "Valor do predicado",
    "Decisão WHERE / regra"
  ]
};
config.evaluate=NullChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
