# Gabarito — Memória, alocação e pausas

## Pré-teste

Não. Objetos podem morrer; alocação é acumulada, vivo é retido.

## Previsão

R0:6 concluem,1 coleta recupera16,pausa5,vivo0. R4:4 concluem,1 coleta recupera0,falha na quinta,vivo16.

## Comparação

R0 heap24:6 concluem sem coleta,usado24. R2 heap16:6 concluem,1 coleta,pausa5,vivo12,usado16.

## Múltipla escolha e justificativa dupla

C correta: Os16 MiB continuam vivos; não há espaço para mais4 MiB. A liberaria objetos vivos e violaria a semântica de referências. B confunde unidade temporal com volume.

## Aplicação mínima

Exigir hipótese de objetos temporários versus referências mantidas, métricas independentes e preservação da semântica.

## Checkpoint: explicar

Mais capacidade adia o limite; uma população viva crescente não se torna coletável pelo aumento do heap.

## Checkpoint: transferir

Taxa de alocação, vivo após coleta, frequência/duração das pausas, caminho de referências e memória fora do heap.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
