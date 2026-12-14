(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-16",
  "title": "Capacidade e localidade de cache",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "sequence",
      "label": "Sequência de chaves separadas por vírgula",
      "type": "text",
      "value": "A,B,C,A,B,C"
    },
    {
      "id": "capacity",
      "label": "Capacidade em entradas",
      "type": "number",
      "value": 2,
      "min": 1,
      "max": 10,
      "step": 1
    },
    {
      "id": "policy",
      "label": "Política de substituição",
      "type": "select",
      "value": "lru",
      "options": [
        {
          "value": "lru",
          "label": "LRU: menos recentemente usada"
        },
        {
          "value": "fifo",
          "label": "FIFO: primeira inserida"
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
 evaluate:PerformanceChapter16.evaluate
});
})();
