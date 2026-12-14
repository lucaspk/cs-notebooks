(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-10",
  "title": "Variabilidade e filas",
  "description": "Modelo determinístico. Altere uma condição, confira a tabela e compare com sua previsão.",
  "fields": [
    {
      "id": "count",
      "label": "Requisições (quantidade par)",
      "type": "number",
      "value": 6,
      "min": 2,
      "max": 20,
      "step": 2
    },
    {
      "id": "gap",
      "label": "Intervalo nominal g (ms)",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 40,
      "step": 1
    },
    {
      "id": "service",
      "label": "Média do serviço s (ms)",
      "type": "number",
      "value": 8,
      "min": 1,
      "max": 40,
      "step": 1
    },
    {
      "id": "arrival",
      "label": "Padrão de chegada",
      "type": "select",
      "value": "regular",
      "options": [
        {
          "value": "regular",
          "label": "Regular: uma a cada g"
        },
        {
          "value": "burst",
          "label": "Rajadas: duas a cada 2g"
        }
      ]
    },
    {
      "id": "spread",
      "label": "Amplitude d (menor que s)",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 39,
      "step": 1
    },
    {
      "id": "placement",
      "label": "Ordem do serviço em cada par",
      "type": "select",
      "value": "early",
      "options": [
        {
          "value": "early",
          "label": "Longo primeiro: s+d, s−d"
        },
        {
          "value": "late",
          "label": "Curto primeiro: s−d, s+d"
        }
      ]
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ],
 evaluate:PerformanceChapter10.evaluate
});
})();
