# Gabarito — Retries e amplificação

## Pré-teste

Sim: uma operação pode gerar várias tentativas consumidoras de recurso.

## Previsão

Limite2:8 tentativas/0 sucessos/80 ms trabalho. Limite3:12/4/120. Backoff10 preserva trabalho e leva fim60 sem jitter.

## Comparação

Com b10, segunda onda sincronizada em20 sem jitter; com jitter,21/22/23/24. Pico global ainda4 por causa de0.

## Múltipla escolha e justificativa dupla

A correta: O mesmo trabalho foi espaçado no tempo; não houve redução das tentativas neste cenário. B contradiz12/4=3; espaçar não reduz a contagem. C confunde agenda com segurança semântica de repetir.

## Aplicação mínima

Exigir idempotência/deduplicação, prazo total e limite de tentativas; não repetir toda falha indiscriminadamente.

## Checkpoint: explicar

Tentativas falhas também consomem CPU/I/O/conexões; contar finais subestima demanda.

## Checkpoint: transferir

Sobrecarga aumenta falhas, retries aumentam carga e novas falhas; são necessários orçamento, admissão e observação do downstream.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
