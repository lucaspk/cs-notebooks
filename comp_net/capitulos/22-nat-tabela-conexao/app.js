(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Tradução de saída e de retorno UDP",
  "description": "Registre sua previsão e altere uma condição por vez. A tabela mostra eventos do modelo didático, sem tráfego real.",
  "fields": [
    {
      "id": "clients",
      "label": "Clientes internos enviando (mesma porta 5000)",
      "type": "number",
      "value": 2,
      "min": 1,
      "max": 4
    },
    {
      "id": "capacity",
      "label": "Portas públicas disponíveis (a partir de 40000)",
      "type": "number",
      "value": 2,
      "min": 1,
      "max": 4
    },
    {
      "id": "idle",
      "label": "Tempo sem atividade antes da entrada (s)",
      "type": "number",
      "value": 10,
      "min": 0,
      "max": 90
    },
    {
      "id": "unsolicited",
      "label": "Entrada para porta pública 8080, sem saída anterior",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "forward",
      "label": "Encaminhar estaticamente UDP/8080 para .50:80",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Instante (s)",
    "Datagrama / evento",
    "Tradução / tabela",
    "Resultado"
  ]
};
config.evaluate=NatChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
