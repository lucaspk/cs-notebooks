# Gabarito — Transações e atomicidade

## Pré-teste

Não: pode ficar apenas o débito. Precisa de uma fronteira que agrupe ambas as alterações.

## Previsão

Transação com qualquer interrupção preserva100/50. Autocommit após débito deixa70/50; após crédito70/80 mesmo sem sucesso final. Sem falha ambos70/80, soma150; transação confirma só ao final.

## Comparação

Valor120 falha na validação e mantém100/50 nos dois modos. Não tratar recusa antes de escrever como falha parcial. Estado de trabalho pode diferir do confirmado até commit.

## Múltipla escolha e justificativa dupla

A correta. B supõe ausência de falha; C inventa desfazer confirmações independentes.

## Aplicação mínima

BEGIN, validar saldo, debitar, creditar, COMMIT; erro leva a ROLLBACK. Concorrentes podem ler saldo antigo, exigindo proteção adicional. Não prometer segurança concorrente pelo exemplo sequencial.

## Checkpoint: explicar

Atomicidade agrupa efeitos; durabilidade persiste confirmação sob hipóteses de falha; isolamento coordena concorrência. Rollback não desfaz outro commit.

## Checkpoint: transferir

Confirmação pode ter ocorrido antes da resposta perdida; retry pode executar outra transferência válida e atômica. Precisa identificar operação/protocolo de deduplicação, fora deste modelo.

Critério geral: uma conclusão sem evidência do cenário é parcial; resposta completa distingue regra, estado observado e limite do modelo. Exemplos alternativos são aceitos quando respeitam as hipóteses declaradas.
