(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-08",
  "title": "Fila de um servidor",
  "description": "Modelo determinístico. Altere uma condição, confira a tabela e compare com sua previsão.",
  "fields": [
    {
      "id": "count",
      "label": "Requisições do lote",
      "type": "number",
      "value": 5,
      "min": 1,
      "max": 20,
      "step": 1
    },
    {
      "id": "gap",
      "label": "Intervalo entre chegadas (ms)",
      "type": "number",
      "value": 10,
      "min": 0,
      "max": 40,
      "step": 1
    },
    {
      "id": "service",
      "label": "Serviço fixo (ms)",
      "type": "number",
      "value": 15,
      "min": 1,
      "max": 40,
      "step": 1
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ],
 evaluate:PerformanceChapter08.evaluate
});
})();
