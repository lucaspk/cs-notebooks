(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Checkpoint e recuperação",
  "description": "Registre sua previsão. Altere uma condição por vez; cada avaliação reinicia o cenário e mostra hipóteses, decisões e evidências.",
  "fields": [
    {
      "id": "end",
      "label": "Último LSN durável antes da falha",
      "type": "number",
      "value": 5,
      "min": 0,
      "max": 5,
      "step": 1
    },
    {
      "id": "checkpoint",
      "label": "Checkpoint quiescente concluído",
      "type": "select",
      "value": 2,
      "options": [
        {
          "value": 0,
          "label": "Base inicial0"
        },
        {
          "value": 2,
          "label": "Após commit de T1 em2"
        },
        {
          "value": 4,
          "label": "Após commit de T2 em4"
        }
      ]
    },
    {
      "id": "flush",
      "label": "Gravar também páginas de todos os vencedores",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Etapa / posição",
    "Estado / operação",
    "Resultado / evidência",
    "Regra / limite"
  ]
};
config.evaluate=DataChapter23.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
