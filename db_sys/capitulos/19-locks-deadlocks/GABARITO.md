# Gabarito — Locks e deadlocks

## Pré-teste

Não: espera pode terminar quando dono confirma. Ciclo de dependências é evidência de impasse no modelo.

## Previsão

Oposta/sem resolução:ambas running, T1→T2→T1. Com abort:T2 aborted,T1 committed. Com ordem comum ambas committed e houve espera deT2.

## Comparação

Ordem oposta sempre detecta ciclo; resolução decide se persiste. Ordem comum não forma ciclo independentemente da opção, e ambas terminam.

## Múltipla escolha e justificativa dupla

A correta. B descreve contenção sem ciclo. C descreve compartilhamento temporal normal, sem espera circular.

## Aplicação mínima

Adquirir por ID crescente de conta em todos os caminhos, manter proteção adequada e liberar no fim. Continua havendo disputa sobre mesmas contas, mas não a inversão deste padrão.

## Checkpoint: explicar

Abortar vítima desfaz sua tentativa e libera recursos; liberar sem rollback pode expor estado parcial. Vítima não teve sucesso e pode precisar retry.

## Checkpoint: transferir

Retry limitado com backoff/jitter apropriado, diagnóstico de ciclos, métricas de abort/latência e política de vítimas. Repetir sempre a mesma vítima pode impedir progresso dela; recuperação não prova fairness.

Critério geral: uma conclusão sem evidência do cenário é parcial; resposta completa distingue regra, estado observado e limite do modelo. Exemplos alternativos são aceitos quando respeitam as hipóteses declaradas.
