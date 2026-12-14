(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-23",
  "title": "Capacidade e objetivos de serviço",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "service",
      "label": "Serviço por requisição (ms)",
      "type": "number",
      "value": 8,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "workers",
      "label": "Servidores independentes",
      "type": "number",
      "value": 1,
      "min": 1,
      "max": 8,
      "step": 1
    },
    {
      "id": "capacity",
      "label": "Limite interno: fila + serviço",
      "type": "number",
      "value": 100,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "deadline",
      "label": "Deadline desde chegada (ms)",
      "type": "number",
      "value": 30,
      "min": 1,
      "max": 500,
      "step": 1
    },
    {
      "id": "target",
      "label": "Objetivo de P95 (ms)",
      "type": "number",
      "value": 20,
      "min": 1,
      "max": 500,
      "step": 1
    },
    {
      "id": "max-error",
      "label": "Máximo de ofertas sem sucesso (%)",
      "type": "number",
      "value": 5,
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
 evaluate:PerformanceChapter23.evaluate
});
})();
