(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Isolamento e anomalias",
  "description": "Registre sua previsão e altere uma condição por vez. Cada avaliação reinicia o cenário; a tabela mostra evidências do modelo didático.",
  "fields": [
    {
      "id": "scenario",
      "label": "Histórico",
      "type": "select",
      "value": "nonrepeat",
      "options": [
        {
          "value": "dirty",
          "label": "Leitura suja"
        },
        {
          "value": "nonrepeat",
          "label": "Leitura não repetível"
        },
        {
          "value": "lost-update",
          "label": "Atualização perdida"
        },
        {
          "value": "write-skew",
          "label": "Write skew de plantão"
        }
      ]
    },
    {
      "id": "level",
      "label": "Contrato didático",
      "type": "select",
      "value": "read-committed",
      "options": [
        {
          "value": "read-uncommitted",
          "label": "Leitura não confirmada"
        },
        {
          "value": "read-committed",
          "label": "Read committed por instrução"
        },
        {
          "value": "snapshot",
          "label": "Snapshot + conflito de escrita"
        },
        {
          "value": "serializable",
          "label": "Serializável ideal com retry mostrado"
        }
      ]
    }
  ],
  "columns": [
    "Passo",
    "Transação / estado",
    "Evento / resultado",
    "Regra / decisão"
  ]
};
config.evaluate=DataChapter18.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
