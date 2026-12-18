# Gabarito — Redes cloud

## Pré-teste

Não. Resolução identifica destino, mas não comprova rota, endereçamento, política, listener, autenticação ou saúde. Diagnosticar por camada com evidência; não transformar sucesso de DNS em sucesso da operação de negócio.

## Previsão

Saída por NAT entrega com rota/política corretas e sem IPv4 público da workload. Entrada espontânea bloqueia. Caminho direto precisa IPv4 público na workload além de rota e políticas. O NAT público possui endereço próprio assumido; não se está afirmando NAT sem acesso externo.

## Comparar cenários

Direto sem público bloqueia por endereço; com público entrega se demais condições passam. Endpoint sem rota bloqueia primeiro por rota; rota restaurada com política falsa bloqueia por política. Endpoint atende objetos, não navegação geral. As linhas de configuração não são prova de pacote ter percorrido etapas posteriores ao primeiro bloqueio.

## Múltipla escolha e justificativa dupla

A correta: combina requisitos e distingue iniciador. B ignora endereçamento e política. C atribui ao endpoint roteamento universal e autenticação que não fornece. Conectividade privada não concede identidade, permissão ou confidencialidade por si só.

## Aplicação mínima

Exigir entrada pública com roteamento/política específicos até API ou balanceador, banco com rota privada e acesso apenas das identidades/caminhos necessários. Endpoint de objetos com rota específica e IAM/TLS separados. Não aceitar abrir banco para internet como requisito automático de API pública. Declarar retorno e DNS que o modelo assume.

## Checkpoint: explicar

Endereço só torna possível identificar/endereçar a ponta naquela topologia; não cria rota nem remove filtragem. Cada condição é necessária no fluxo direto. Teste controlado deve mudar uma variável e preservar evidência das outras, sem inferir que IP público garante exposição.

## Checkpoint: transferir

Investigar autenticação, identidade efetiva e política de autorização do serviço, além de recurso/ação solicitados. Uma resposta da API pode comprovar parte do caminho, mas não toda aplicação. Abrir rede indiscriminadamente não concede permissão e amplia exposição.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
