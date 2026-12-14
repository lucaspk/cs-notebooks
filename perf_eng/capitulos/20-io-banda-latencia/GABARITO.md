# Gabarito — I/O: banda e latência

## Pré-teste

Não. Parcela fixa e limites de sobreposição podem dominar.

## Previsão

Depth1:fim88. Depth8:fim18. L0:fim8 em ambos,32 MiB e banda4.

## Comparação

Quanto maior tamanho, maior parcela de transferência; medir recorrência declarada. Dobrar banda só reduz essa parcela, não os10 ms fixos por emissão.

## Múltipla escolha e justificativa dupla

A correta: As oito transferências compartilham a banda4 MiB/ms; só as latências se sobrepõem. B cria banda que o canal compartilhado não possui. C elimina bytes indevidamente: volume continua32 MiB.

## Aplicação mínima

Exigir bytes equivalentes, agenda, unidade de banda e uma variável por comparação; separar leitura real de cache.

## Checkpoint: explicar

O teto considera apenas transferência; prontidão, emissão e ociosidade do canal podem acrescentar tempo.

## Checkpoint: transferir

Pedir tamanho/quantidade, latência, banda efetiva, profundidade, localidade, cache e limite do dispositivo/caminho.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
