(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Replicação: introdução",
  "description": "Registre sua previsão. Altere uma condição por vez; cada avaliação reinicia o cenário e mostra hipóteses, decisões e evidências.",
  "fields": [
    {
      "id": "received",
      "label": "Último commit recebido duravelmente na réplica",
      "type": "number",
      "value": 2,
      "min": 0,
      "max": 4,
      "step": 1
    },
    {
      "id": "applied",
      "label": "Aplicação solicitada na réplica",
      "type": "number",
      "value": 1,
      "min": 0,
      "max": 4,
      "step": 1
    },
    {
      "id": "policy",
      "label": "Quando reconhecer sucesso ao cliente",
      "type": "select",
      "value": "async",
      "options": [
        {
          "value": "async",
          "label": "Após durabilidade local"
        },
        {
          "value": "receipt",
          "label": "Após recebimento durável na réplica"
        },
        {
          "value": "apply",
          "label": "Após aplicação na réplica"
        }
      ]
    },
    {
      "id": "route",
      "label": "Destino da leitura",
      "type": "select",
      "value": "replica",
      "options": [
        {
          "value": "replica",
          "label": "Réplica"
        },
        {
          "value": "primary",
          "label": "Primário"
        }
      ]
    },
    {
      "id": "token",
      "label": "Posição mínima exigida pela leitura",
      "type": "number",
      "value": 4,
      "min": 0,
      "max": 4,
      "step": 1
    },
    {
      "id": "wait",
      "label": "Exigir barreira de leitura na posição mínima",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Etapa / posição",
    "Estado / operação",
    "Resultado / evidência",
    "Regra / limite"
  ]
};
config.evaluate=DataChapter25.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
