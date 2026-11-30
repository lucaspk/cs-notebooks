(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Restrições e evolução de esquema",
  "description": "Registre sua previsão e altere uma condição por vez. Cada avaliação reinicia o cenário; a tabela mostra evidências do modelo didático.",
  "fields": [
    {
      "id": "mode",
      "label": "Estratégia",
      "type": "select",
      "value": "staged",
      "options": [
        {
          "value": "staged",
          "label": "Migração em etapas"
        },
        {
          "value": "direct",
          "label": "Validação direta sem reparo"
        }
      ]
    },
    {
      "id": "stage",
      "label": "Última etapa cumulativa (0–4)",
      "type": "number",
      "value": 1,
      "min": 0,
      "max": 4
    },
    {
      "id": "duplicate",
      "label": "Legado contém email duplicado",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "incoming",
      "label": "Tentar inserir id4 com email ausente",
      "type": "checkbox",
      "value": true
    }
  ],
  "columns": [
    "Etapa / registro",
    "Identidade / estado",
    "Email / resultado",
    "Garantia / limite"
  ]
};
config.evaluate=DataChapter11.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
