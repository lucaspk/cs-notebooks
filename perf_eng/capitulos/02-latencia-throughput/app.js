(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-02",
  "title": "Latência e throughput",
  "description": "Modelo determinístico. Altere uma condição, confira a tabela e compare com sua previsão.",
  "fields": [
    {
      "id": "count",
      "label": "Requisições no lote",
      "type": "number",
      "value": 8,
      "min": 1,
      "max": 24,
      "step": 1
    },
    {
      "id": "service",
      "label": "Serviço por requisição (ms)",
      "type": "number",
      "value": 100,
      "min": 10,
      "max": 500,
      "step": 1
    },
    {
      "id": "workers",
      "label": "Servidores independentes",
      "type": "number",
      "value": 2,
      "min": 1,
      "max": 8,
      "step": 1
    },
    {
      "id": "window",
      "label": "Fim da janela T (ms)",
      "type": "number",
      "value": 400,
      "min": 10,
      "max": 3000,
      "step": 1
    },
    {
      "id": "errors",
      "label": "Primeiras requisições que falham",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 24,
      "step": 1
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ],
 evaluate:PerformanceChapter02.evaluate
});
})();
