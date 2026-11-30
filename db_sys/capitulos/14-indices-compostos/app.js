(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Índices compostos e cobertura",
  "description": "Registre sua previsão e altere uma condição por vez. Cada avaliação reinicia o cenário; a tabela mostra evidências do modelo didático.",
  "fields": [
    {
      "id": "order",
      "label": "Ordem das chaves",
      "type": "select",
      "value": "tenant-day",
      "options": [
        {
          "value": "tenant-day",
          "label": "tenant, dia, id"
        },
        {
          "value": "day-tenant",
          "label": "dia, tenant, id"
        }
      ]
    },
    {
      "id": "tenant",
      "label": "Tenant da igualdade",
      "type": "select",
      "value": "A",
      "options": [
        {
          "value": "A",
          "label": "A"
        },
        {
          "value": "B",
          "label": "B"
        },
        {
          "value": "C",
          "label": "C"
        }
      ]
    },
    {
      "id": "minimum",
      "label": "Dia mínimo inclusivo",
      "type": "number",
      "value": 3,
      "min": 1,
      "max": 5
    },
    {
      "id": "projection",
      "label": "Campo retornado",
      "type": "select",
      "value": "id",
      "options": [
        {
          "value": "id",
          "label": "id"
        },
        {
          "value": "amount",
          "label": "valor"
        }
      ]
    },
    {
      "id": "include",
      "label": "Incluir valor como payload",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Entrada / fase",
    "Chave / quantidade",
    "Residual / cobertura",
    "Saída / acesso"
  ]
};
config.evaluate=DataChapter14.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
