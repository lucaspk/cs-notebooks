(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "A mesma perda em HTTP/1.1, HTTP/2 e HTTP/3",
  "description": "Registre sua previsão e altere uma condição por vez. A tabela mostra eventos do modelo didático, sem tráfego real.",
  "fields": [
    {
      "id": "rtt",
      "label": "RTT de requisição/resposta (ms)",
      "type": "number",
      "value": 40,
      "min": 5,
      "max": 200
    },
    {
      "id": "recovery",
      "label": "Atraso adicional para recuperar o primeiro pedaço de A (ms)",
      "type": "number",
      "value": 80,
      "min": 1,
      "max": 400
    },
    {
      "id": "loss",
      "label": "Perder o primeiro pedaço de A",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "connections",
      "label": "Conexões HTTP/1.1 (1 serial ou 2 independentes)",
      "type": "number",
      "value": 1,
      "min": 1,
      "max": 2
    },
    {
      "id": "blocked",
      "label": "Bloquear UDP no caminho do QUIC",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Protocolo",
    "Objeto A pronto (ms)",
    "Objeto B pronto (ms)",
    "Bloqueio / recurso"
  ]
};
config.evaluate=Http3Chapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
