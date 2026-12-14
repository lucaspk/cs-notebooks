# Gabarito — N+1 e batching

## Pré-teste

Não. As mesmas N+1 linhas continuam necessárias; custos fixos mudam.

## Previsão

Lote1:11 viagens/121 ms;5:3/41;10:2/31. Trabalho11 ms e22 KiB. F0:todos11 ms.

## Comparação

N11:ambos lote5 e6 têm3 lotes filhos,4 viagens,12 linhas,52 ms nos demais defaults.

## Múltipla escolha e justificativa dupla

A correta: Elimina oito custos fixos de10 ms e preserva as11 linhas. B altera resultado: continuam11 linhas. C ignora22 KiB preservados pelo modelo.

## Aplicação mínima

Exigir teto de lote, preservação de resultado/ordem/duplicatas e contrato de snapshot; explicitar limites externos ao modelo.

## Checkpoint: explicar

Um JOIN pode repetir colunas da raiz por filha; menos viagens não garante menor volume.

## Checkpoint: transferir

Pedir plano/cardinalidade, bytes reais, CPU, memória/spill, parâmetros e latência por lote.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
