(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Buffer e leitura da aplicação",
  "description": "Antes de mudar uma entrada, registre sua previsão. As linhas mostram eventos e valores do modelo didático.",
  "fields": [
    {
      "id": "capacity",
      "label": "Capacidade do buffer (bytes)",
      "type": "number",
      "value": 8,
      "min": 0,
      "max": 16
    },
    {
      "id": "read",
      "label": "Leitura da aplicação por rodada (bytes)",
      "type": "number",
      "value": 2,
      "min": 0,
      "max": 16
    },
    {
      "id": "total",
      "label": "Dados totais a enviar (bytes)",
      "type": "number",
      "value": 24,
      "min": 0,
      "max": 64
    },
    {
      "id": "rounds",
      "label": "Rodadas abstratas",
      "type": "number",
      "value": 8,
      "min": 1,
      "max": 12
    }
  ],
  "columns": [
    "Rodada",
    "Bytes lidos",
    "rwnd antes do envio",
    "Bytes enviados",
    "Ocupação após envio",
    "rwnd após envio",
    "ACK"
  ]
};
config.evaluate=FlowChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
