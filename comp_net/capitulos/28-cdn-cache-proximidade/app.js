(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Um objeto na borda e na origem",
  "description": "Registre sua previsão e altere uma condição por vez. A tabela mostra eventos do modelo didático, sem tráfego real.",
  "fields": [
    {
      "id": "times",
      "label": "Instantes das consultas em ordem (s)",
      "type": "text",
      "value": "0 20 60 61"
    },
    {
      "id": "ttl",
      "label": "Frescor compartilhado max-age (s)",
      "type": "number",
      "value": 60,
      "min": 0,
      "max": 300
    },
    {
      "id": "edge",
      "label": "RTT cliente–borda (ms)",
      "type": "number",
      "value": 20,
      "min": 1,
      "max": 200
    },
    {
      "id": "origin",
      "label": "RTT borda–origem (ms)",
      "type": "number",
      "value": 100,
      "min": 1,
      "max": 500
    },
    {
      "id": "policy",
      "label": "Política da resposta",
      "type": "select",
      "value": "public",
      "options": [
        {
          "value": "public",
          "label": "public, armazenável na borda"
        },
        {
          "value": "private",
          "label": "private, fora do cache compartilhado"
        },
        {
          "value": "no-store",
          "label": "no-store, não armazenar"
        }
      ]
    },
    {
      "id": "change",
      "label": "Origem muda de v1 para v2 em 30 s",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Consulta (s)",
    "Decisão do cache",
    "Versão entregue",
    "Custo estimado (ms)"
  ]
};
config.evaluate=CdnChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
