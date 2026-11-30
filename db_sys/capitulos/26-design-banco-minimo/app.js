(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Design de um banco mínimo",
  "description": "Registre sua previsão. Altere uma condição por vez; cada avaliação reinicia o cenário e mostra hipóteses, decisões e evidências.",
  "fields": [
    {
      "id": "stock",
      "label": "Estoque inicial de P",
      "type": "number",
      "value": 1,
      "min": 1,
      "max": 3,
      "step": 1
    },
    {
      "id": "quantity",
      "label": "Quantidade de cada pedido",
      "type": "number",
      "value": 1,
      "min": 1,
      "max": 2,
      "step": 1
    },
    {
      "id": "atomic",
      "label": "Guarda e decremento na mesma operação atômica",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "unique",
      "label": "Identificador do pedido único com deduplicação atômica",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "retry",
      "label": "Repetir R1 após as duas requisições",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "index",
      "label": "Usar índice de produto nas sondagens",
      "type": "checkbox",
      "value": true
    }
  ],
  "columns": [
    "Etapa / posição",
    "Estado / operação",
    "Resultado / evidência",
    "Regra / limite"
  ]
};
config.evaluate=DataChapter26.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
