(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-14",
  "title": "Retries e amplificação",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "clients",
      "label": "Operações originais",
      "type": "number",
      "value": 4,
      "min": 1,
      "max": 12,
      "step": 1
    },
    {
      "id": "attempts",
      "label": "Máximo de tentativas por operação",
      "type": "number",
      "value": 3,
      "min": 1,
      "max": 5,
      "step": 1
    },
    {
      "id": "failures",
      "label": "Primeiras tentativas que falham por cliente",
      "type": "number",
      "value": 2,
      "min": 0,
      "max": 5,
      "step": 1
    },
    {
      "id": "service",
      "label": "Serviço de cada tentativa (ms)",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 50,
      "step": 1
    },
    {
      "id": "backoff",
      "label": "Backoff inicial (ms)",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 100,
      "step": 1
    },
    {
      "id": "jitter",
      "label": "Espalhar retries com deslocamento determinístico",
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
 evaluate:PerformanceChapter14.evaluate
});
})();
