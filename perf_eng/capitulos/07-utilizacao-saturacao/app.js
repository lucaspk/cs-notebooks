(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-07",
  "title": "Utilização e saturação",
  "description": "Modelo determinístico. Altere uma condição, confira a tabela e compare com sua previsão.",
  "fields": [
    {
      "id": "rate",
      "label": "Chegadas oferecidas (req/s)",
      "type": "number",
      "value": 50,
      "min": 0,
      "max": 300,
      "step": 1
    },
    {
      "id": "cpu",
      "label": "Demanda CPU por requisição (ms)",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "io",
      "label": "Demanda I/O por requisição (ms)",
      "type": "number",
      "value": 15,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "cores",
      "label": "Núcleos idênticos",
      "type": "number",
      "value": 1,
      "min": 1,
      "max": 8,
      "step": 1
    },
    {
      "id": "devices",
      "label": "Dispositivos I/O idênticos",
      "type": "number",
      "value": 1,
      "min": 1,
      "max": 8,
      "step": 1
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ],
 evaluate:PerformanceChapter07.evaluate
});
})();
