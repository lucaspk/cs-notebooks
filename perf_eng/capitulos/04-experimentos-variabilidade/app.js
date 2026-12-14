(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-04",
  "title": "Experimentos e variabilidade",
  "description": "Modelo determinístico. Altere uma condição, confira a tabela e compare com sua previsão.",
  "fields": [
    {
      "id": "pairs",
      "label": "Observações por versão",
      "type": "number",
      "value": 4,
      "min": 2,
      "max": 10,
      "step": 1
    },
    {
      "id": "order",
      "label": "Desenho da ordem",
      "type": "select",
      "value": "blocked",
      "options": [
        {
          "value": "blocked",
          "label": "Todas A, depois B"
        },
        {
          "value": "ab",
          "label": "Pares A/B"
        },
        {
          "value": "ba",
          "label": "Pares B/A"
        },
        {
          "value": "balanced",
          "label": "Pares alternados A/B e B/A"
        }
      ]
    },
    {
      "id": "drift",
      "label": "Deriva por posição (ms)",
      "type": "number",
      "value": 1,
      "min": 0,
      "max": 3,
      "step": 1
    },
    {
      "id": "noise",
      "label": "Amplitude da perturbação periódica (ms)",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 4,
      "step": 1
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ],
 evaluate:PerformanceChapter04.evaluate
});
})();
