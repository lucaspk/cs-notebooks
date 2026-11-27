(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Uma fila de oportunidades no mesmo canal",
  "description": "Registre sua previsão e altere uma condição por vez. A tabela mostra eventos do modelo didático, sem tráfego real.",
  "fields": [
    {
      "id": "durations",
      "label": "Tempo de transmissão por quadro em cada estação (ms)",
      "type": "text",
      "value": "1 4 1"
    },
    {
      "id": "packets",
      "label": "Quadros por estação, todos prontos em 0",
      "type": "number",
      "value": 3,
      "min": 1,
      "max": 6
    },
    {
      "id": "overhead",
      "label": "Overhead de acesso e controle por quadro Wi-Fi (ms)",
      "type": "number",
      "value": 1,
      "min": 0,
      "max": 5
    },
    {
      "id": "busy",
      "label": "Fração do tempo ocupada por tráfego externo (%)",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 80
    },
    {
      "id": "medium",
      "label": "Meio do experimento",
      "type": "select",
      "value": "wifi",
      "options": [
        {
          "value": "wifi",
          "label": "Canal Wi-Fi compartilhado"
        },
        {
          "value": "wired",
          "label": "Enlaces com fio independentes"
        }
      ]
    }
  ],
  "columns": [
    "Estação / carga",
    "Início (ms)",
    "Fim (ms)",
    "Interpretação"
  ]
};
config.evaluate=WifiChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
