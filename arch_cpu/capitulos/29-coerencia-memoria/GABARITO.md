# Gabarito — Coerência de caches e ordenação

## Pré-teste

pretest: Não sob coerência: protocolo precisa invalidar/atualizar ou coordenar para preservar a ordem daquela linha.

## Previsão

predict: Observa 9; ambos S com 9, RAM 9. A segunda escrita invalida C0 e assume M; leitura final força writeback.

## Comparação

compare: Após W0, RAM contém 0 e C0 está M com 7; R1 produz writeback de 7 e duas cópias S. W1 invalida C0 e deixa C1 em M com 9; RAM pode ficar 7 até nova transferência.

## Transferência

design-transfer: False sharing pode alternar exclusividade/invalidações mesmo sem dado lógico compartilhado. O modelo é uma linha sem offsets/tempo; não mede latência nem garante ausência de data race.

## Checkpoint

checkpoint-explain: Coerência é sobre versões de uma linha; ordenação relaciona operações em endereços distintos; read-modify-write pode exigir operação atômica, pois duas ações individuais coerentes não evitam lost update.

## Limites

checkpoint-limit: MSI educacional de uma linha, 2 núcleos, eventos serializados, snooping atômico. Sem MESI, buffers, redes de interconexão, fences, latência ou múltiplos endereços. Não usar o rastro como prova de consistência sequencial geral.

## Múltipla escolha e justificativa dupla

Correta: A.

A: É o contrato do modelo monolinha com eventos atômicos.

B: Ordenação entre endereços é outra dimensão não modelada.

C: Write-back permite RAM antiga enquanto cache M possui a versão nova.

D: Exclusividade M invalida o outro dono.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
