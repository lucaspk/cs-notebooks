(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Consultas e validade do cache",
  "description": "Antes de mudar uma entrada, registre sua previsão. As linhas mostram eventos e valores do modelo didático.",
  "fields": [
    {
      "id": "times",
      "label": "Instantes das consultas (s, em ordem)",
      "type": "text",
      "value": "0 20 60 61"
    },
    {
      "id": "ttl",
      "label": "TTL do registro A positivo (s)",
      "type": "number",
      "value": 60,
      "min": 0,
      "max": 300
    },
    {
      "id": "negative",
      "label": "SOA.MINIMUM para resposta negativa (s)",
      "type": "number",
      "value": 30,
      "min": 0,
      "max": 300
    },
    {
      "id": "initial",
      "label": "Resposta inicial da autoridade",
      "type": "select",
      "value": "answer",
      "options": [
        {
          "value": "answer",
          "label": "A = 192.0.2.20"
        },
        {
          "value": "nxdomain",
          "label": "NXDOMAIN"
        },
        {
          "value": "nodata",
          "label": "NOERROR sem A (NODATA)"
        },
        {
          "value": "servfail",
          "label": "SERVFAIL"
        },
        {
          "value": "timeout",
          "label": "Autoridade não responde"
        }
      ]
    },
    {
      "id": "change",
      "label": "Autoridade publica A = 192.0.2.21 aos 30 s",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "recursive-down",
      "label": "Resolvedor recursivo indisponível",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Consulta (s)",
    "Etapa",
    "Resultado / evidência",
    "TTL restante (s)"
  ]
};
config.evaluate=DnsChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
