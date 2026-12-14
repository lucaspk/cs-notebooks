(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-11",
  "title": "Concorrência e pools",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "count",
      "label": "Requisições no lote",
      "type": "number",
      "value": 6,
      "min": 1,
      "max": 24,
      "step": 1
    },
    {
      "id": "workers",
      "label": "Slots do pool",
      "type": "number",
      "value": 2,
      "min": 1,
      "max": 8,
      "step": 1
    },
    {
      "id": "cores",
      "label": "Núcleos de CPU",
      "type": "number",
      "value": 2,
      "min": 1,
      "max": 8,
      "step": 1
    },
    {
      "id": "cpu",
      "label": "CPU por requisição (ms)",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 50,
      "step": 1
    },
    {
      "id": "io",
      "label": "Espera I/O por requisição (ms)",
      "type": "number",
      "value": 30,
      "min": 0,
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
 evaluate:PerformanceChapter11.evaluate
});
})();
