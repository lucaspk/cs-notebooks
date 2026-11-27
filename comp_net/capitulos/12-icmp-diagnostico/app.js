(function(){
'use strict';
const config={
  "id": "transport-demo",
  "title": "Diagnóstico recebido ou silêncio",
  "description": "Altere uma variável por vez e compare a evidência com sua previsão.",
  "fields": [
    {
      "id": "ttl",
      "label": "TTL da solicitação de eco",
      "type": "number",
      "min": 1,
      "max": 255,
      "value": 3
    },
    {
      "id": "route",
      "label": "Rota em R1 presente",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "echo",
      "label": "B responde a solicitações de eco",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "feedback",
      "label": "Permitir saída da mensagem ICMP gerada",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "return-path",
      "label": "Caminho de retorno entrega a resposta",
      "type": "checkbox",
      "value": true
    }
  ],
  "columns": [
    "Perspectiva",
    "Evidência",
    "Tipo / código"
  ]
};
config.evaluate=IcmpChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
