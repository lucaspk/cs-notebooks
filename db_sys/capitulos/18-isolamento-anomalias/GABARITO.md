# Gabarito — Isolamento e anomalias

## Pré-teste

Não: ausência de leitura suja não impõe serialização de decisões entre itens.

## Previsão

Read committed final80 perde débito10; snapshot abortaT2 e fica90, retry ainda necessário; serializável abortaT2, retry lê90 e confirma70. Write skew snapshot termina0/0, regra violada.

## Comparação

Suja só em leitura não confirmada:40 antes do abort; demais100. Não repetível em RU/RC:100→120; snapshot/serial100→100. Lost update RU/RC80, snapshot90 com abort, serial70 após retry. Write skew RU/RC/snapshot0/0; serial0/1 com abort e nova decisão.

## Múltipla escolha e justificativa dupla

A correta. B confunde versões confirmadas com dirty read. C atribui serializabilidade a visão estável.

## Aplicação mínima

Aceitar serializabilidade+retry ou lock comum que serialize decisão e releitura dentro da proteção. Não basta bloquear somente a linha escrita por cada médico.

## Checkpoint: explicar

Não repetível altera uma leitura dentro da transação; write skew combina decisões sobre múltiplos itens e escritas disjuntas. Abort requer tratar erro/repetir, não é sucesso.

## Checkpoint: transferir

Verificar leituras e cálculo do valor absoluto, ordem de confirmação e conflitos. Escrita atômica relativa, lock ou validação podem mudar o histórico; o nome do nível não descreve sozinho o protocolo da aplicação.

Critério geral: uma conclusão sem evidência do cenário é parcial; resposta completa distingue regra, estado observado e limite do modelo. Exemplos alternativos são aceitos quando respeitam as hipóteses declaradas.
