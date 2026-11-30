(function(){
'use strict';
const config={
  "id": "query-demo",
  "title": "OUTER JOIN e ausências",
  "description": "Preveja o resultado e altere uma condição por vez. Cada avaliação parte dos dados iniciais; a tabela apresenta evidências do modelo, sem executar um banco.",
  "fields": [
    {
      "id": "placement",
      "label": "Posição da condição de nota",
      "type": "select",
      "value": "on",
      "options": [
        {
          "value": "on",
          "label": "ON: só pares com nota suficiente"
        },
        {
          "value": "where",
          "label": "WHERE: filtrar após LEFT JOIN"
        },
        {
          "value": "none",
          "label": "Sem filtro de nota"
        }
      ]
    },
    {
      "id": "minimum",
      "label": "Limiar nota >=",
      "type": "number",
      "value": 60,
      "min": 0,
      "max": 100
    }
  ],
  "columns": [
    "Aluno",
    "Avaliação / origem",
    "Nota",
    "Decisão / motivo"
  ]
};
config.evaluate=QueryChapter06.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
