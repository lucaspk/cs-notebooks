(function(){
'use strict';
const config={
  "id": "transport-demo",
  "title": "Handshake e estado em cada ponta",
  "description": "Altere uma variável por vez e compare a evidência com sua previsão. Reduza os eventos visíveis e avance o controle para acompanhar as transições; mudar o cenário recalcula todo o rastro.",
  "fields": [
    {
      "id": "loss",
      "label": "Segmento perdido na primeira transmissão",
      "type": "select",
      "value": "none",
      "options": [
        {
          "value": "none",
          "label": "Sem perda"
        },
        {
          "value": "syn",
          "label": "SYN"
        },
        {
          "value": "synack",
          "label": "SYN+ACK"
        },
        {
          "value": "ack",
          "label": "ACK final"
        }
      ]
    },
    {
      "id": "retry",
      "label": "Permitir uma recuperação por timeout",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "listening",
      "label": "Servidor possui listener TCP",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "close",
      "label": "Fechamento ordenado após handshake completo",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "visible",
      "label": "Eventos visíveis (0 = estado inicial)",
      "type": "number",
      "min": 0,
      "max": 16,
      "value": 16
    }
  ],
  "columns": [
    "Evento",
    "Segmento",
    "Cliente após evento",
    "Servidor após evento"
  ]
};
config.evaluate=TcpChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
