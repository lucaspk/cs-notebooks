(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-15",
  "title": "Cache: hits, misses e custo",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "sequence",
      "label": "Sequência de chaves separadas por vírgula",
      "type": "text",
      "value": "A,B,A,B,A,B"
    },
    {
      "id": "lookup",
      "label": "Consulta ao cache (ms)",
      "type": "number",
      "value": 1,
      "min": 0,
      "max": 20,
      "step": 1
    },
    {
      "id": "origin",
      "label": "Busca na origem (ms)",
      "type": "number",
      "value": 20,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "enabled",
      "label": "Usar cache inicialmente vazio",
      "type": "checkbox",
      "value": true
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ]
,
 evaluate:PerformanceChapter15.evaluate
});
})();
