(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Backup e restauração",
  "description": "Registre sua previsão. Altere uma condição por vez; cada avaliação reinicia o cenário e mostra hipóteses, decisões e evidências.",
  "fields": [
    {
      "id": "base",
      "label": "Posição da cópia consistente",
      "type": "select",
      "value": 2,
      "options": [
        {
          "value": 0,
          "label": "Base0: A100/B50"
        },
        {
          "value": 2,
          "label": "Base2: A70/B50"
        },
        {
          "value": 4,
          "label": "Base4: A70/B80"
        }
      ]
    },
    {
      "id": "target",
      "label": "Ponto confirmado desejado",
      "type": "select",
      "value": 6,
      "options": [
        {
          "value": 0,
          "label": "Ponto0"
        },
        {
          "value": 2,
          "label": "Ponto2"
        },
        {
          "value": 4,
          "label": "Ponto4"
        },
        {
          "value": 6,
          "label": "Ponto6"
        }
      ]
    },
    {
      "id": "available",
      "label": "Log arquivado disponível até LSN",
      "type": "number",
      "value": 6,
      "min": 0,
      "max": 6,
      "step": 1
    },
    {
      "id": "gap",
      "label": "LSN ausente (0 = nenhum)",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 6,
      "step": 1
    },
    {
      "id": "verified",
      "label": "Cópia passou pela verificação",
      "type": "checkbox",
      "value": true
    }
  ],
  "columns": [
    "Etapa / posição",
    "Estado / operação",
    "Resultado / evidência",
    "Regra / limite"
  ]
};
config.evaluate=DataChapter24.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
