(function(){
'use strict';
const config={
  "id": "data-demo",
  "title": "Serializabilidade e invariantes",
  "description": "Registre sua previsão. Altere uma condição por vez; cada avaliação reinicia o cenário e mostra hipóteses, decisões e evidências.",
  "fields": [
    {
      "id": "schedule",
      "label": "Histórico proposto",
      "type": "select",
      "value": "skew",
      "options": [
        {
          "value": "skew",
          "label": "Duas leituras conjuntas e duas desativações"
        },
        {
          "value": "serial",
          "label": "T1 termina antes de T2 começar"
        },
        {
          "value": "independent",
          "label": "Desativações sem consultar o outro item"
        }
      ]
    },
    {
      "id": "policy",
      "label": "Política de aceitação",
      "type": "select",
      "value": "snapshot",
      "options": [
        {
          "value": "snapshot",
          "label": "Snapshot sem conflito entre escritas distintas"
        },
        {
          "value": "serializable",
          "label": "Rejeitar ciclo e repetir T2 neste exemplo"
        }
      ]
    }
  ],
  "columns": [
    "Etapa / posição",
    "Estado / operação",
    "Resultado / evidência",
    "Regra / limite"
  ]
};
config.evaluate=DataChapter21.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
