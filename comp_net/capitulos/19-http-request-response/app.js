(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Cronologia de um objeto HTTP",
  "description": "Antes de mudar uma entrada, registre sua previsão. As linhas mostram eventos e valores do modelo didático.",
  "fields": [
    {
      "id": "rtt",
      "label": "RTT do caminho (ms)",
      "type": "number",
      "value": 40,
      "min": 1,
      "max": 500
    },
    {
      "id": "dns",
      "label": "Resolução DNS em cache miss (ms)",
      "type": "number",
      "value": 30,
      "min": 0,
      "max": 1000
    },
    {
      "id": "processing",
      "label": "Processamento no servidor (ms)",
      "type": "number",
      "value": 20,
      "min": 0,
      "max": 2000
    },
    {
      "id": "bytes",
      "label": "Corpo da resposta (bytes)",
      "type": "number",
      "value": 100000,
      "min": 0,
      "max": 1000000
    },
    {
      "id": "mbps",
      "label": "Banda efetiva (Mbit/s)",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 1000
    },
    {
      "id": "cached",
      "label": "IP já disponível em cache DNS",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "reuse",
      "label": "Conexão compatível já estabelecida",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "tls",
      "label": "HTTPS com TLS",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "status",
      "label": "Status da resposta",
      "type": "select",
      "value": "200",
      "options": [
        {
          "value": "200",
          "label": "200 OK"
        },
        {
          "value": "404",
          "label": "404 Not Found"
        },
        {
          "value": "503",
          "label": "503 Service Unavailable"
        }
      ]
    }
  ],
  "columns": [
    "Etapa",
    "Início (ms)",
    "Fim (ms)",
    "Duração (ms)",
    "Evidência"
  ]
};
config.evaluate=HttpChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
