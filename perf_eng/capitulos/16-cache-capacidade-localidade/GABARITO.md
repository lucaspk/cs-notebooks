# Gabarito — Capacidade e localidade de cache

## Pré-teste

Não. A chave pode ser expulsa antes do próximo acesso.

## Previsão

Cap2:0 hits/6 misses. Cap3:3/3. A,B,A,C,A cap2:LRU2 hits e FIFO1; após C, FIFO expulsou A.

## Comparação

Agrupada dá3 hits e3 misses; intercalada0/6. A mesma frequência agregada esconde distâncias de reutilização.

## Múltipla escolha e justificativa dupla

C correta: FIFO considera inserção, não recência de acesso. A descreve LRU e contradiz FIFO. B criaria duplicatas que o modelo não permite; hit não insere nova chave.

## Aplicação mínima

Exigir rastro, estados da fila e diferenças de política demonstradas; o exemplo trabalhado é válido.

## Checkpoint: explicar

Objetos diferentes ocupam quantidades diferentes de memória; contar entradas perde a restrição em bytes.

## Checkpoint: transferir

Rastro, distâncias de reutilização, tamanhos, misses frios/capacidade, política e expirações; medir taxas com população equivalente.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
