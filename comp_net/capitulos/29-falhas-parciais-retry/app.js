(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Incremento remoto com respostas perdidas",
  "description": "Registre sua previsão e altere uma condição por vez. A tabela mostra eventos do modelo didático, sem tráfego real.",
  "fields": [
    {
      "id": "failure",
      "label": "Falha do cenário",
      "type": "select",
      "value": "after",
      "options": [
        {
          "value": "before",
          "label": "Primeiro pedido perdido antes de executar"
        },
        {
          "value": "after",
          "label": "Primeira resposta perdida após executar"
        },
        {
          "value": "delayed",
          "label": "Primeira execução atrasada além do prazo"
        },
        {
          "value": "return-down",
          "label": "Caminho de respostas indisponível em todas as tentativas"
        }
      ]
    },
    {
      "id": "attempts",
      "label": "Máximo de tentativas incluindo a primeira",
      "type": "number",
      "value": 2,
      "min": 1,
      "max": 4
    },
    {
      "id": "timeout",
      "label": "Prazo local por tentativa (ms)",
      "type": "number",
      "value": 50,
      "min": 30,
      "max": 200
    },
    {
      "id": "backoff",
      "label": "Espera adicional antes de repetir (ms)",
      "type": "number",
      "value": 0,
      "min": 0,
      "max": 100
    },
    {
      "id": "dedupe",
      "label": "Servidor deduplica por chave, com registro atômico",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "reuse",
      "label": "Reutilizar a mesma chave em todas as tentativas",
      "type": "checkbox",
      "value": true
    }
  ],
  "columns": [
    "Instante (ms)",
    "Tentativa / resultado",
    "Evento",
    "Efeito / observação"
  ]
};
config.evaluate=RetryChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
