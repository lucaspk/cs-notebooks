(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Estado UDP e política de entrada",
  "description": "Registre sua previsão e altere uma condição por vez. A tabela mostra eventos do modelo didático, sem tráfego real.",
  "fields": [
    {
      "id": "idle",
      "label": "Intervalo entre saída e entrada (s)",
      "type": "number",
      "value": 10,
      "min": 0,
      "max": 90
    },
    {
      "id": "outbound",
      "label": "Permitir saída UDP para o servidor",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "wrong-peer",
      "label": "Retorno vem de outro IP remoto",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "early",
      "label": "Enviar entrada para 5000 antes da saída",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "service",
      "label": "Permitir entrada nova UDP/8080 explicitamente",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Instante (s)",
    "Etapa",
    "Tupla",
    "Decisão / motivo"
  ]
};
config.evaluate=FirewallChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
