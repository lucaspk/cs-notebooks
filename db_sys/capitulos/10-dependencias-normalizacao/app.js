(function(){
'use strict';
const config={
  "id": "query-demo",
  "title": "Dependências e normalização",
  "description": "Preveja o resultado e altere uma condição por vez. Cada avaliação parte dos dados iniciais; a tabela apresenta evidências do modelo, sem executar um banco.",
  "fields": [
    {
      "id": "layout",
      "label": "Representação",
      "type": "select",
      "value": "flat",
      "options": [
        {
          "value": "flat",
          "label": "Tabela única de matrículas"
        },
        {
          "value": "split",
          "label": "Matrículas + catálogo Cursos"
        }
      ]
    },
    {
      "id": "action",
      "label": "Operação independente",
      "type": "select",
      "value": "update",
      "options": [
        {
          "value": "update",
          "label": "Trocar docente de BD para Nina"
        },
        {
          "value": "delete",
          "label": "Excluir matrícula de SO"
        },
        {
          "value": "insert",
          "label": "Criar curso REDES/Ivo sem aluno"
        }
      ]
    },
    {
      "id": "complete",
      "label": "Na tabela única: atualizar todas as cópias de BD",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "decomposition",
      "label": "Recomposição da base original",
      "type": "select",
      "value": "safe",
      "options": [
        {
          "value": "safe",
          "label": "Por curso: sem perda"
        },
        {
          "value": "unsafe",
          "label": "Por aluno: pares espúrios"
        }
      ]
    }
  ],
  "columns": [
    "Fato / etapa",
    "Aluno-curso / estrutura",
    "Docente / contagem",
    "Regra / diagnóstico"
  ]
};
config.evaluate=QueryChapter10.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
