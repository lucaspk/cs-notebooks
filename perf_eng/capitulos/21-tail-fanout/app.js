(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-21",
  "title": "Cauda e fan-out",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "branches",
      "label": "Ramos paralelos por requisição",
      "type": "number",
      "value": 4,
      "min": 1,
      "max": 20,
      "step": 1
    },
    {
      "id": "slow",
      "label": "Probabilidade de ramo lento (%)",
      "type": "number",
      "value": 10,
      "min": 0,
      "max": 100,
      "step": 1
    },
    {
      "id": "fast",
      "label": "Duração rápida (ms)",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "tail",
      "label": "Duração lenta: ≥ rápida (ms)",
      "type": "number",
      "value": 100,
      "min": 1,
      "max": 300,
      "step": 1
    },
    {
      "id": "correlation",
      "label": "Dependência entre ramos",
      "type": "select",
      "value": "independent",
      "options": [
        {
          "value": "independent",
          "label": "Independentes"
        },
        {
          "value": "shared",
          "label": "Todos lentos ou rápidos juntos"
        }
      ]
    },
    {
      "id": "budget",
      "label": "Orçamento da resposta (ms)",
      "type": "number",
      "value": 50,
      "min": 1,
      "max": 300,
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
 evaluate:PerformanceChapter21.evaluate
});
})();
