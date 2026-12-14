(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-18",
  "title": "Banco: planos e contenção",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "count",
      "label": "Consultas simultâneas",
      "type": "number",
      "value": 4,
      "min": 1,
      "max": 24,
      "step": 1
    },
    {
      "id": "scan",
      "label": "Custo do plano scan (ms)",
      "type": "number",
      "value": 20,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "index",
      "label": "Custo do plano index (ms)",
      "type": "number",
      "value": 5,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "plan",
      "label": "Plano escolhido",
      "type": "select",
      "value": "scan",
      "options": [
        {
          "value": "scan",
          "label": "Scan: custo informado"
        },
        {
          "value": "index",
          "label": "Index: custo informado"
        }
      ]
    },
    {
      "id": "lock",
      "label": "Serializar no mesmo lock",
      "type": "checkbox",
      "value": true
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ]
,
 evaluate:PerformanceChapter18.evaluate
});
})();
