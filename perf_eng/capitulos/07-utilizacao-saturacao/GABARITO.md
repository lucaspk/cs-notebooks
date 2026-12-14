# Gabarito — Utilização e saturação

## Pré-teste

Não: outros recursos podem estar mais perto do limite; fila e variabilidade também importam.

## Previsão

CPU50%, I/O75%. Dobrar núcleos mantém teto66,667; dobrar dispositivos eleva teto para100. I/O150% é demanda acima da capacidade, não ocupação física.

## Comparação

λ0: ambas0;50:50/75%;100:100/150%. Com dois dispositivos em100:CPU100%, I/O75%. Não há folga na CPU; médias de demanda não garantem espera pequena.

## Múltipla escolha e justificativa dupla

A correta pelo mínimo dos tetos. B ignora I/O inalterado. C confunde demanda exigida com recurso fisicamente disponível.

## Aplicação mínima

Exigir unidades e cálculo λD/1000m, escolher abaixo dos dois tetos e declarar que dispersão, fila, contagem de erros e objetivos de latência ainda precisam ser avaliados.

## Checkpoint: explicar

Oferta pode exceder capacidade; ocupação não excede100%. Cada conclusão exige ambos os recursos, logo o recurso de menor capacidade impede sustentar mais sem mudança de demanda/capacidade.

## Checkpoint: transferir

Examinar I/O, locks, rede, memória, demanda por operação, paralelismo e distribuição entre unidades. Não concluir que só CPU determina capacidade.

Critério geral: exigir unidades, fronteira e população consistentes. Propostas alternativas são válidas quando justificam hipóteses e demonstram os cálculos; não inferir capacidade ou causalidade real a partir da fórmula.
