# Gabarito — Replicação: introdução

## Pré-teste

Não. A réplica pode não ter recebido ou aplicado o commit. É necessário escolher rota/garantia e, para ler a própria escrita, carregar uma posição mínima ou usar outra política adequada.

## Previsão

Sem barreira retorna90 (posição1); com barreira4 fica pendente e value=null. Recebido4 permite aplicar até4 e ler60. Perda definitiva com recebido2 deixa dois commits ausentes; com4 nenhum, mesmo se ainda não aplicados.

## Comparação

Assíncrono reconhece4; recebimento reconhece2; aplicação reconhece1. Leitura simples continua90. Pedido aplicado4 é limitado ao recebido2 e saldo passa80; nunca aplicar log inexistente.

## Múltipla escolha e justificativa dupla

A correta: recebido preserva log, aplicado determina leitura. B ignora atraso entre persistência local, envio e replay; C tenta aplicar registros inexistentes, proibido pelo prefixo.

## Aplicação mínima

Carregar token do commit, esperar aplicação com prazo e fallback explícito ao primário saudável ou retornar indisponibilidade. Timeout não prova abort. Usar identificador idempotente ao verificar/tentar novamente; durabilidade em falhas depende da política.

## Checkpoint: explicar

Local é persistência no primário; recebido é log persistido na réplica; aplicado é visibilidade materializada; reconhecimento é resposta conforme política. Exclusão/corrupção lógica pode ser replicada; backup permite voltar antes dela.

## Checkpoint: transferir

Medir posições de commit/envio/recebimento/aplicação, saúde da rota e da base, timestamp/identidade da operação. Dado ausente pode ser atraso; exclusão replicada não é reparada apenas por ter mais réplicas.

Critério geral: resposta completa declara hipótese, usa evidência do cenário e distingue resultado de garantia. Alternativas de projeto são aceitas quando justificam os invariantes e tratam as falhas indicadas.
