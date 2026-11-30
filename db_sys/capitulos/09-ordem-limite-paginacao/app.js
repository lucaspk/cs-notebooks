(function(){
'use strict';
const config={
  "id": "query-demo",
  "title": "Ordem, limite e paginação",
  "description": "Preveja o resultado e altere uma condição por vez. Cada avaliação parte dos dados iniciais; a tabela apresenta evidências do modelo, sem executar um banco.",
  "fields": [
    {
      "id": "method",
      "label": "Método da página 2",
      "type": "select",
      "value": "offset",
      "options": [
        {
          "value": "offset",
          "label": "OFFSET tamanho"
        },
        {
          "value": "cursor",
          "label": "Cursor após último valor"
        }
      ]
    },
    {
      "id": "change",
      "label": "Mudança após página 1",
      "type": "select",
      "value": "insert",
      "options": [
        {
          "value": "none",
          "label": "Nenhuma"
        },
        {
          "value": "insert",
          "label": "Inserir ID6, score15"
        },
        {
          "value": "delete",
          "label": "Excluir ID1"
        }
      ]
    },
    {
      "id": "order",
      "label": "Ordem e chave do cursor",
      "type": "select",
      "value": "total",
      "options": [
        {
          "value": "total",
          "label": "score, id — desempate único"
        },
        {
          "value": "score",
          "label": "Somente score"
        }
      ]
    },
    {
      "id": "reverse",
      "label": "Inverter empate entre IDs2 e3 no modo só score",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "size",
      "label": "Linhas por página",
      "type": "number",
      "value": 2,
      "min": 1,
      "max": 3
    }
  ],
  "columns": [
    "Etapa",
    "ID / fronteira",
    "Score / limite",
    "Interpretação"
  ]
};
config.evaluate=QueryChapter09.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
