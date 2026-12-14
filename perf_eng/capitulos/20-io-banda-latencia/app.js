(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-20",
  "title": "I/O: banda e latência",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "count",
      "label": "Operações de I/O",
      "type": "number",
      "value": 8,
      "min": 1,
      "max": 64,
      "step": 1
    },
    {
      "id": "size",
      "label": "Volume por operação (MiB)",
      "type": "number",
      "value": 4,
      "min": 1,
      "max": 64,
      "step": 1
    },
    {
      "id": "latency",
      "label": "Latência fixa antes de transferir (ms)",
      "type": "number",
      "value": 10,
      "min": 0,
      "max": 100,
      "step": 1
    },
    {
      "id": "bandwidth",
      "label": "Banda compartilhada (MiB/ms)",
      "type": "number",
      "value": 4,
      "min": 1,
      "max": 64,
      "step": 1
    },
    {
      "id": "depth",
      "label": "Operações em voo",
      "type": "number",
      "value": 1,
      "min": 1,
      "max": 16,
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
 evaluate:PerformanceChapter20.evaluate
});
})();
