(function(){
'use strict';
const config={
  "id": "query-demo",
  "title": "Agrupamento e agregações",
  "description": "Preveja o resultado e altere uma condição por vez. Cada avaliação parte dos dados iniciais; a tabela apresenta evidências do modelo, sem executar um banco.",
  "fields": [
    {
      "id": "filter",
      "label": "Ativar WHERE valor >= limiar",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "minimum",
      "label": "Limiar de valor no WHERE",
      "type": "number",
      "value": 10,
      "min": 0,
      "max": 30
    },
    {
      "id": "having",
      "label": "HAVING COUNT(*) >=",
      "type": "number",
      "value": 1,
      "min": 0,
      "max": 4
    },
    {
      "id": "group",
      "label": "Agrupamento",
      "type": "select",
      "value": "team",
      "options": [
        {
          "value": "team",
          "label": "GROUP BY equipe"
        },
        {
          "value": "all",
          "label": "Todos: agregação global"
        }
      ]
    }
  ],
  "columns": [
    "Venda / grupo",
    "Valor / contagens",
    "Etapa / agregados",
    "Decisão"
  ]
};
config.evaluate=QueryChapter07.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
