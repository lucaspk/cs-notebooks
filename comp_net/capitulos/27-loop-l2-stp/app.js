(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Broadcast no triângulo A–B–C",
  "description": "Registre sua previsão e altere uma condição por vez. A tabela mostra eventos do modelo didático, sem tráfego real.",
  "fields": [
    {
      "id": "stp",
      "label": "Usar árvore de encaminhamento já convergida",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "root",
      "label": "Switch eleito root",
      "type": "select",
      "value": "A",
      "options": [
        {
          "value": "A",
          "label": "Switch A"
        },
        {
          "value": "B",
          "label": "Switch B"
        },
        {
          "value": "C",
          "label": "Switch C"
        }
      ]
    },
    {
      "id": "failed",
      "label": "Enlace indisponível antes da convergência",
      "type": "select",
      "value": "none",
      "options": [
        {
          "value": "none",
          "label": "Nenhum"
        },
        {
          "value": "AB",
          "label": "AB"
        },
        {
          "value": "AC",
          "label": "AC"
        },
        {
          "value": "BC",
          "label": "BC"
        }
      ]
    },
    {
      "id": "waves",
      "label": "Ondas de chegadas observadas",
      "type": "number",
      "value": 6,
      "min": 1,
      "max": 10
    }
  ],
  "columns": [
    "Etapa",
    "Enlace / chegada",
    "Decisão",
    "Evidência"
  ]
};
config.evaluate=SpanningChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
