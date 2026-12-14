# Gabarito — Timeouts e cancelamento

## Pré-teste

Não. O trabalho pode continuar além da desistência do cliente.

## Previsão

Prazo15:0 sucessos;80 sem cancelar,15 cancelando. Prazo40:2 sucessos;80 sem cancelar,40 cancelando.

## Comparação

Em20 e40 a conclusão é sucesso; em19/39 a tarefa em execução pode ser cortada. Nenhuma tarefa vencida começa trabalho com cancelamento.

## Múltipla escolha e justificativa dupla

C correta: Precisamos saber se o cancelamento chegou e foi respeitado para estimar recurso liberado. A confunde desistência com rollback; não há transações no modelo. B só vale no cancelamento ideal, não decorre do timeout.

## Aplicação mínima

Exigir prazo fim a fim, propagação, checagens e mecanismo de confirmação/compensação/idempotência para efeitos.

## Checkpoint: explicar

Renovar o prazo por tentativa pode ultrapassar o orçamento total; o restante deve diminuir.

## Checkpoint: transferir

Chave de idempotência e consulta do resultado/estado confirmado; timeout não prova que não houve commit.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
