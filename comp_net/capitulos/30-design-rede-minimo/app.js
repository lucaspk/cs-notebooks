(function(){
'use strict';
const config={
  "id": "network-demo",
  "title": "Requisitos, endereços e caminho de serviço",
  "description": "Registre sua previsão e altere uma condição por vez. A tabela mostra eventos do modelo didático, sem tráfego real.",
  "fields": [
    {
      "id": "clients",
      "label": "Clientes LAN além do gateway e host do serviço",
      "type": "number",
      "value": 10,
      "min": 1,
      "max": 300
    },
    {
      "id": "prefix",
      "label": "Prefixo LAN 192.0.2.0 (bits)",
      "type": "number",
      "value": 24,
      "min": 24,
      "max": 30
    },
    {
      "id": "path",
      "label": "Origem do acesso",
      "type": "select",
      "value": "internet",
      "options": [
        {
          "value": "internet",
          "label": "Cliente na Internet via roteador"
        },
        {
          "value": "lan",
          "label": "Cliente na LAN via host"
        },
        {
          "value": "peer",
          "label": "Outro contêiner na bridge"
        }
      ]
    },
    {
      "id": "publish",
      "label": "Publicar host TCP/8443 → contêiner TCP/443",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "listen",
      "label": "Bind do serviço dentro do contêiner",
      "type": "select",
      "value": "all",
      "options": [
        {
          "value": "all",
          "label": "0.0.0.0:443 (interfaces do namespace)"
        },
        {
          "value": "loopback",
          "label": "127.0.0.1:443 (só loopback interno)"
        }
      ]
    },
    {
      "id": "dns",
      "label": "Resolução de nome funciona para o cliente",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "inbound",
      "label": "Política permite o fluxo de entrada do serviço",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "tls",
      "label": "Identidade TLS válida para o nome acessado",
      "type": "checkbox",
      "value": true
    },
    {
      "id": "bridge",
      "label": "Contêiner cliente e api estão na mesma bridge de usuário",
      "type": "checkbox",
      "value": true
    }
  ],
  "columns": [
    "Grupo",
    "Requisito / etapa",
    "Configuração / resultado",
    "Justificativa"
  ]
};
config.evaluate=DesignChapter.evaluate;
PlaygroundComponents.mount('#chapter-lab',config);
})();
