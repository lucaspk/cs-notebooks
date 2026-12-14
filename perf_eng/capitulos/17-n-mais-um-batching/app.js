(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-17",
  "title": "N+1 e batching",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "count",
      "label": "Linhas filhas N",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "batch",
      "label": "Linhas por lote",
      "type": "number",
      "value": 5,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "fixed",
      "label": "Custo fixo por viagem (ms)",
      "type": "number",
      "value": 10,
      "min": 0,
      "max": 100,
      "step": 1
    },
    {
      "id": "per",
      "label": "Trabalho por linha (ms)",
      "type": "number",
      "value": 1,
      "min": 1,
      "max": 20,
      "step": 1
    },
    {
      "id": "bytes",
      "label": "Payload por linha (KiB)",
      "type": "number",
      "value": 2,
      "min": 1,
      "max": 100,
      "step": 1
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ]
,
 evaluate:PerformanceChapter17.evaluate
});
})();
