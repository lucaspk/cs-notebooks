(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "MVCC e snapshots",
  "description": "Registre sua previsão e altere uma condição por vez. Cada avaliação reinicia o cenário; a tabela mostra evidências do modelo didático.",
  "fields": [
    {
      "id": "mode",
      "label": "Fronteira do snapshot de leitura",
      "type": "select",
      "value": "transaction",
      "options": [
        {
          "value": "transaction",
          "label": "Uma visão por transação"
        },
        {
          "value": "statement",
          "label": "Nova visão por instrução"
        }
      ]
    },
    {
      "id": "start",
      "label": "Início e primeira leitura",
      "type": "select",
      "value": 2,
      "options": [
        {
          "value": 2,
          "label": "Instante2"
        },
        {
          "value": 6,
          "label": "Instante6"
        }
      ]
    },
    {
      "id": "writer",
      "label": "Estado da versão120",
      "type": "select",
      "value": "committed",
      "options": [
        {
          "value": "committed",
          "label": "Confirmada em5"
        },
        {
          "value": "active",
          "label": "Ainda ativa em8"
        },
        {
          "value": "aborted",
          "label": "Abortada"
        }
      ]
    },
    {
      "id": "own",
      "label": "Leitor escreve150 após primeira leitura",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "oldest",
      "label": "Horizonte conservador externo",
      "type": "select",
      "value": 2,
      "options": [
        {
          "value": 2,
          "label": "Snapshot2"
        },
        {
          "value": 6,
          "label": "Snapshot6"
        }
      ]
    }
  ],
  "columns": [
    "Versão / etapa",
    "Valor / decisão",
    "Tempo / fronteira",
    "Regra / limite"
  ]
};
config.evaluate=DataChapter20.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
