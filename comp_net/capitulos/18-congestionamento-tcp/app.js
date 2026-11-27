(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Crescimento e recuo da janela",
  "description": "Antes de mudar uma entrada, registre sua previsão. As linhas mostram eventos e valores do modelo didático.",
  "fields": [
    {
      "id": "capacity",
      "label": "Orçamento de aceitação (segmentos/rodada)",
      "type": "number",
      "value": 6,
      "min": 1,
      "max": 32
    },
    {
      "id": "threshold",
      "label": "ssthresh inicial (segmentos)",
      "type": "number",
      "value": 8,
      "min": 2,
      "max": 32
    },
    {
      "id": "rounds",
      "label": "Rodadas resolvidas",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 16
    }
  ],
  "columns": [
    "Rodada",
    "cwnd enviada",
    "Fase antes do envio",
    "Aceitos",
    "Perdidos",
    "ssthresh seguinte",
    "cwnd seguinte"
  ]
};
config.evaluate=CongestionChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
