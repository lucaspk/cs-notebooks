(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-03",
  "title": "Distribuições e percentis",
  "description": "Modelo determinístico. Altere uma condição, confira a tabela e compare com sua previsão.",
  "fields": [
    {
      "id": "samples",
      "label": "Latências em ms (vírgula separa; ponto decimal)",
      "type": "text",
      "value": "10,10,10,10,10,10,10,10,10,100"
    },
    {
      "id": "p",
      "label": "Percentil (%)",
      "type": "number",
      "value": 90,
      "min": 1,
      "max": 100,
      "step": 1
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ],
 evaluate:PerformanceChapter03.evaluate
});
})();
