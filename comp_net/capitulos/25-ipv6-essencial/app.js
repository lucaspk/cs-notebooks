(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Entrega direta e descoberta do roteador IPv6",
  "description": "Registre sua previsão e altere uma condição por vez. A tabela mostra eventos do modelo didático, sem tráfego real.",
  "fields": [
    {
      "id": "destination",
      "label": "Destino IPv6 unicast (hexadecimal)",
      "type": "text",
      "value": "2001:db8:1::20"
    },
    {
      "id": "cache",
      "label": "MAC do próximo salto já conhecido",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "neighbor",
      "label": "Vizinho responde à descoberta",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "router",
      "label": "Roteador padrão fe80::1 configurado",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "hop",
      "label": "Hop Limit inicial",
      "type": "number",
      "value": 64,
      "min": 1,
      "max": 255
    }
  ],
  "columns": [
    "Etapa",
    "Resultado",
    "Interpretação"
  ]
};
config.evaluate=Ipv6Chapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
