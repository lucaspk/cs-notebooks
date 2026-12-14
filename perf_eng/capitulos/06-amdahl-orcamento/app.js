(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-06",
  "title": "Amdahl e orçamento de otimização",
  "description": "Modelo determinístico. Altere uma condição, confira a tabela e compare com sua previsão.",
  "fields": [
    {
      "id": "fraction",
      "label": "Parcela otimizável da baseline (%)",
      "type": "number",
      "value": 60,
      "min": 0,
      "max": 100,
      "step": 1
    },
    {
      "id": "factor",
      "label": "Aceleração da parcela",
      "type": "number",
      "value": 2,
      "min": 1,
      "max": 20,
      "step": 1
    },
    {
      "id": "overhead",
      "label": "Custo novo por operação (ms)",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 50,
      "step": 1
    },
    {
      "id": "budget",
      "label": "Orçamento de latência (ms)",
      "type": "number",
      "value": 80,
      "min": 1,
      "max": 150,
      "step": 1
    }
  ],
  "columns": [
    "Evento / medida",
    "Valor / agenda",
    "Resultado / unidade",
    "Fronteira / limite"
  ],
 evaluate:PerformanceChapter06.evaluate
});
})();
