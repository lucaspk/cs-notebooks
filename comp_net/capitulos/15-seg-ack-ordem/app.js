(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "ACK cumulativo e buracos",
  "description": "Antes de mudar uma entrada, registre sua previsão. As linhas mostram eventos e valores do modelo didático.",
  "fields": [
    {
      "id": "order",
      "label": "Chegadas de segmentos (identificadores 1–4)",
      "type": "text",
      "value": "2 3 1 2 4"
    }
  ],
  "columns": [
    "Chegada",
    "Intervalo de bytes",
    "ACK cumulativo",
    "Novos bytes liberados",
    "Guardados após o buraco / repetição"
  ]
};
config.evaluate=SegmentsChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
