(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Aquisição e validade do lease",
  "description": "Registre sua previsão e altere uma condição por vez. A tabela mostra eventos do modelo didático, sem tráfego real.",
  "fields": [
    {
      "id": "lease",
      "label": "Duração do lease (s)",
      "type": "number",
      "value": 80,
      "min": 8,
      "max": 800
    },
    {
      "id": "service",
      "label": "Alcance dos servidores após aquisição inicial",
      "type": "select",
      "value": "up",
      "options": [
        {
          "value": "up",
          "label": "Unicast e broadcast respondem"
        },
        {
          "value": "unicast-blocked",
          "label": "Só broadcast responde"
        },
        {
          "value": "down",
          "label": "Nenhum servidor responde"
        }
      ]
    },
    {
      "id": "conflict",
      "label": "Detectar conflito após ACK inicial",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Instante (s)",
    "Estado do cliente",
    "Mensagem / evento",
    "Configuração / consequência"
  ]
};
config.evaluate=DhcpChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
