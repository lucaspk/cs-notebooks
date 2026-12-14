(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-12",
  "title": "Backpressure e admissão",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "count",
      "label": "Ofertas do produtor",
      "type": "number",
      "value": 8,
      "min": 1,
      "max": 24,
      "step": 1
    },
    {
      "id": "gap",
      "label": "Intervalo entre ofertas (ms)",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 30,
      "step": 1
    },
    {
      "id": "service",
      "label": "Serviço por tarefa (ms)",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 50,
      "step": 1
    },
    {
      "id": "capacity",
      "label": "Limite interno: fila + serviço",
      "type": "number",
      "value": 2,
      "min": 1,
      "max": 12,
      "step": 1
    },
    {
      "id": "mode",
      "label": "Quando o limite enche",
      "type": "select",
      "value": "reject",
      "options": [
        {
          "value": "reject",
          "label": "Rejeitar imediatamente"
        },
        {
          "value": "defer",
          "label": "Adiar admissão no produtor"
        }
      ]
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ]
,
 evaluate:PerformanceChapter12.evaluate
});
})();
