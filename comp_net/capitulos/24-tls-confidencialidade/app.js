(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Validação de identidade e integridade do canal",
  "description": "Registre sua previsão e altere uma condição por vez. A tabela mostra eventos do modelo didático, sem tráfego real.",
  "fields": [
    {
      "id": "mode",
      "label": "Proteção do canal",
      "type": "select",
      "value": "tls",
      "options": [
        {
          "value": "tls",
          "label": "TLS 1.3 com validação obrigatória"
        },
        {
          "value": "plain",
          "label": "HTTP sem TLS"
        }
      ]
    },
    {
      "id": "trusted",
      "label": "Cadeia do certificado confiável",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "name",
      "label": "Certificado corresponde a aula.example",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "valid",
      "label": "Certificado dentro da validade",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "tamper",
      "label": "Alterar registro de aplicação em trânsito",
      "type": "checkbox",
      "value": false
    },
    {
      "id": "malicious",
      "label": "Servidor envia conteúdo enganoso",
      "type": "checkbox",
      "value": false
    }
  ],
  "columns": [
    "Etapa",
    "Observação",
    "Garantia / limite"
  ]
};
config.evaluate=TlsChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
