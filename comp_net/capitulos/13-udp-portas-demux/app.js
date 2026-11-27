(function(){
'use strict';
const config={
  "id": "transport-demo",
  "title": "Datagramas e sockets receptores",
  "description": "Altere uma variável por vez e compare a evidência com sua previsão.",
  "fields": [
    {
      "id": "destination",
      "label": "IP do destino",
      "type": "select",
      "value": "192.0.2.20",
      "options": [
        {
          "value": "192.0.2.20",
          "label": "192.0.2.20 — host A"
        },
        {
          "value": "192.0.2.21",
          "label": "192.0.2.21 — host B"
        }
      ]
    },
    {
      "id": "port",
      "label": "Porta UDP de destino",
      "type": "number",
      "min": 1,
      "max": 65535,
      "value": 9000
    },
    {
      "id": "order",
      "label": "Agenda de chegada na rede",
      "type": "select",
      "value": "normal",
      "options": [
        {
          "value": "normal",
          "label": "1, 2, 3"
        },
        {
          "value": "reverse",
          "label": "3, 2, 1"
        },
        {
          "value": "duplicate",
          "label": "2, 1, 2, 3 — duplicação"
        }
      ]
    },
    {
      "id": "lost",
      "label": "Datagrama perdido (0 = nenhum)",
      "type": "number",
      "min": 0,
      "max": 3,
      "value": 0
    }
  ],
  "columns": [
    "Etapa",
    "Origem / vínculo",
    "Destino / conteúdo",
    "Receptor / resultado"
  ]
};
config.evaluate=UdpChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
