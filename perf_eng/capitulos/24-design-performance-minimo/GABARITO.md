# Gabarito — Design de performance mínimo

## Pré-teste

Contrato, correção, população equivalente, latência desde oferta, todas as falhas e trabalho; uma média isolada não basta.

## Previsão

Baseline:P95100,5/20 sucessos,75% erro,trabalho200. Serviço4:P954,20/20,0%,trabalho80,aprova. Serviço10/cap1:10/20,50% erro,P9510,trabalho100,reprova.

## Comparação

Serviço4/um:80 ms trabalho; serviço10/três:200 ms trabalho,20 sucessos,P9510 e folga300>200; ambos aprovam nos defaults. Limite1 pode esconder fila recusando ofertas.

## Múltipla escolha e justificativa dupla

A correta: Ele atende os critérios declarados no modelo, preservando carga e resultado por hipótese; produção ainda exige evidência própria. B ignora que reduzir erros por rejeição só muda o tipo de falha e preserva ofertas sem sucesso. C afirma ganho sem preservar resultado nem verificar critérios do contrato.

## Aplicação mínima

Exigir todos os itens do mini-RFC, números reproduzíveis, correção verificada fora da hipótese e rollback com gatilho observável; considerar custo extra de servidores.

## Checkpoint: explicar

Se previsão e resultado divergem, rever fronteira e medidas, buscar outro gargalo e testar mudança isolada sem acumular causas não controladas.

## Checkpoint: transferir

Mapear deadlines fim a fim, retries/idempotência, dependências/fan-out, consistência/replicação, limites por serviço, observabilidade e recuperação; aprofundar na Fase5.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
