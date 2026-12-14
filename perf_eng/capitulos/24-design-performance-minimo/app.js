(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-24",
  "title": "Design de performance mínimo",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "count",
      "label": "Ofertas idênticas em ambos os cenários",
      "type": "number",
      "value": 20,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "gap",
      "label": "Intervalo entre ofertas (ms)",
      "type": "number",
      "value": 5,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "service",
      "label": "Serviço candidato (ms)",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "workers",
      "label": "Servidores candidatos independentes",
      "type": "number",
      "value": 1,
      "min": 1,
      "max": 8,
      "step": 1
    },
    {
      "id": "capacity",
      "label": "Limite candidato: fila + serviço",
      "type": "number",
      "value": 20,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "deadline",
      "label": "Prazo comum desde chegada (ms)",
      "type": "number",
      "value": 30,
      "min": 1,
      "max": 500,
      "step": 1
    },
    {
      "id": "target",
      "label": "Objetivo comum P95 (ms)",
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
 evaluate:PerformanceChapter24.evaluate
});
})();
