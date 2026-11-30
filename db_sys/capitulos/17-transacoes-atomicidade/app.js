(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Transações e atomicidade",
  "description": "Registre sua previsão e altere uma condição por vez. Cada avaliação reinicia o cenário; a tabela mostra evidências do modelo didático.",
  "fields": [
    {
      "id": "mode",
      "label": "Fronteira",
      "type": "select",
      "value": "transaction",
      "options": [
        {
          "value": "transaction",
          "label": "Uma transação para débito e crédito"
        },
        {
          "value": "autocommit",
          "label": "Uma confirmação por escrita"
        }
      ]
    },
    {
      "id": "amount",
      "label": "Valor transferido",
      "type": "number",
      "value": 30,
      "min": 1,
      "max": 150
    },
    {
      "id": "failure",
      "label": "Interrupção",
      "type": "select",
      "value": "after-debit",
      "options": [
        {
          "value": "after-debit",
          "label": "Após débito"
        },
        {
          "value": "after-credit",
          "label": "Após crédito, antes da conclusão"
        },
        {
          "value": "none",
          "label": "Sem interrupção"
        }
      ]
    }
  ],
  "columns": [
    "Etapa",
    "Estado de trabalho / decisão",
    "Estado confirmado",
    "Garantia / limite"
  ]
};
config.evaluate=DataChapter17.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
