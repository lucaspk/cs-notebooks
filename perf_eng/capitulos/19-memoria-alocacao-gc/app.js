(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-19",
  "title": "Memória, alocação e pausas",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "count",
      "label": "Operações solicitadas",
      "type": "number",
      "value": 6,
      "min": 1,
      "max": 30,
      "step": 1
    },
    {
      "id": "allocation",
      "label": "Alocação por operação (MiB)",
      "type": "number",
      "value": 4,
      "min": 1,
      "max": 16,
      "step": 1
    },
    {
      "id": "retained",
      "label": "Retido por operação (MiB)",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 16,
      "step": 1
    },
    {
      "id": "heap",
      "label": "Capacidade do heap (MiB)",
      "type": "number",
      "value": 16,
      "min": 1,
      "max": 128,
      "step": 1
    },
    {
      "id": "pause",
      "label": "Pausa por coleta (ms)",
      "type": "number",
      "value": 5,
      "min": 0,
      "max": 30,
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
 evaluate:PerformanceChapter19.evaluate
});
})();
