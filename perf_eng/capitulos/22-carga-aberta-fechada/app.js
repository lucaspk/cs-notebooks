(function(){
'use strict';
PlaygroundComponents.mount('#chapter-lab', {
  "id": "performance-22",
  "title": "Carga aberta e fechada",
  "description": "Altere uma condição e confira a agenda e as medidas. Tempos e recursos são sintéticos; hipóteses e exemplo estão acima.",
  "fields": [
    {
      "id": "count",
      "label": "Requisições no lote",
      "type": "number",
      "value": 8,
      "min": 1,
      "max": 40,
      "step": 1
    },
    {
      "id": "gap",
      "label": "Intervalo aberto / think time fechado (ms)",
      "type": "number",
      "value": 5,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "service",
      "label": "Serviço por requisição (ms)",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 100,
      "step": 1
    },
    {
      "id": "mode",
      "label": "Gerador de carga",
      "type": "select",
      "value": "open",
      "options": [
        {
          "value": "open",
          "label": "Aberto: chegada a cada intervalo"
        },
        {
          "value": "closed",
          "label": "Fechado: um cliente espera a resposta"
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
 evaluate:PerformanceChapter22.evaluate
});
})();
