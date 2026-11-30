(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "WAL e durabilidade",
  "description": "Registre sua previsão. Altere uma condição por vez; cada avaliação reinicia o cenário e mostra hipóteses, decisões e evidências.",
  "fields": [
    {
      "id": "stable",
      "label": "Último LSN durável do log",
      "type": "number",
      "value": 2,
      "min": 0,
      "max": 3,
      "step": 1
    },
    {
      "id": "flush",
      "label": "Páginas que tentam gravar",
      "type": "select",
      "value": "both",
      "options": [
        {
          "value": "none",
          "label": "Nenhuma"
        },
        {
          "value": "A",
          "label": "Somente A"
        },
        {
          "value": "both",
          "label": "A e B"
        }
      ]
    },
    {
      "id": "enforce",
      "label": "Aplicar regra WAL antes de gravar página",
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
config.evaluate=DataChapter22.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
