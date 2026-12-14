(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-13",
  "title": "Timeouts e cancelamento",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "count",
      "label": "Requisições simultâneas",
      "type": "number",
      "value": 4,
      "min": 1,
      "max": 24,
      "step": 1
    },
    {
      "id": "service",
      "label": "Serviço por requisição (ms)",
      "type": "number",
      "value": 20,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "deadline",
      "label": "Prazo absoluto desde chegada (ms)",
      "type": "number",
      "value": 15,
      "min": 1,
      "max": 200,
      "step": 1
    },
    {
      "id": "cancel",
      "label": "Cancelar trabalho quando o prazo termina",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ]
,
 evaluate:PerformanceChapter13.evaluate
});
})();
