(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-05",
  "title": "Profiling e caminho crítico",
  "description": "Modelo determinístico. Altere uma condição, confira a tabela e compare com sua previsão.",
  "fields": [
    {
      "id": "pre",
      "label": "CPU antes dos ramos (ms)",
      "type": "number",
      "value": 10,
      "min": 0,
      "max": 200,
      "step": 1
    },
    {
      "id": "a",
      "label": "Espera I/O A antes de otimizar (ms)",
      "type": "number",
      "value": 40,
      "min": 0,
      "max": 200,
      "step": 1
    },
    {
      "id": "b",
      "label": "Espera I/O B (ms)",
      "type": "number",
      "value": 60,
      "min": 0,
      "max": 200,
      "step": 1
    },
    {
      "id": "post",
      "label": "CPU após os ramos (ms)",
      "type": "number",
      "value": 10,
      "min": 0,
      "max": 200,
      "step": 1
    },
    {
      "id": "mode",
      "label": "Dependência dos ramos",
      "type": "select",
      "value": "parallel",
      "options": [
        {
          "value": "parallel",
          "label": "A e B iniciam juntos"
        },
        {
          "value": "serial",
          "label": "A e depois B"
        }
      ]
    },
    {
      "id": "factor",
      "label": "Fator de aceleração somente de A",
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
 evaluate:PerformanceChapter05.evaluate
});
})();
