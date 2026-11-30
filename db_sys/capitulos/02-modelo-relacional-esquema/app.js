(function(){
'use strict';
const config={
  "id": "relational-demo",
  "title": "Uma proposta de dados diante de um esquema",
  "description": "Altere uma condição por vez e compare sua previsão com as evidências. Cada avaliação parte dos dados apresentados no contexto.",
  "fields": [
    {
      "id": "candidate",
      "label": "Terceira linha da proposta",
      "type": "select",
      "value": "valid",
      "options": [
        {
          "value": "valid",
          "label": "(3, Caio, 22)"
        },
        {
          "value": "text-age",
          "label": "(3, Caio, \"22\") — texto"
        },
        {
          "value": "negative",
          "label": "(3, Caio, -1)"
        },
        {
          "value": "duplicate-id",
          "label": "(1, Caio, 22)"
        },
        {
          "value": "duplicate-row",
          "label": "(1, Ana, 20)"
        }
      ]
    },
    {
      "id": "minimum",
      "label": "Idade mínima no esquema",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 21
    },
    {
      "id": "reverse",
      "label": "Inverter ordem de apresentação",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Linha proposta",
    "Idade",
    "Tipo e domínio",
    "Identidade / síntese"
  ]
};
config.evaluate=SchemaChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
