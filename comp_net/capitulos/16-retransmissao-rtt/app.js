(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Estimativa e timeout",
  "description": "Antes de mudar uma entrada, registre sua previsão. As linhas mostram eventos e valores do modelo didático.",
  "fields": [
    {
      "id": "samples",
      "label": "Histórico de amostras RTT válidas (ms)",
      "type": "text",
      "value": "100 120 80"
    },
    {
      "id": "actual",
      "label": "RTT real do novo envio (ms)",
      "type": "number",
      "value": 1500,
      "min": 1,
      "max": 2000
    },
    {
      "id": "lost",
      "label": "Original perdido na ida",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Etapa",
    "Amostra / tempo (ms)",
    "SRTT / evento",
    "RTTVAR",
    "RTO (ms)"
  ]
};
config.evaluate=RetransmissionChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
