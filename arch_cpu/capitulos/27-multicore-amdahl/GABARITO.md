# Gabarito — Multicore e lei de Amdahl

## Pré-teste

pretest: Não. Interleavingé concorrência; simultaneidade exige recursos paralelos disponíveis.

## Previsão

predict: T 0.25+0.1875=0.4375; speedup 16/7≈2.286; teto 4.

## Comparação

compare: T1, 0.4, 0.25(speedups 1, 2.5, 4). Com f 0.95, N 4, T 0.2875, speedup≈3.478; reduzir fração serial aumenta teto, mais núcleos não a remove.

## Transferência

design-transfer: Amdahl foi aplicado a trabalho fixo; escalar problema muda frações/custos e pede outro modelo. Também falta medir comunicação e memória.

## Checkpoint

checkpoint-explain: f 0:speedup 1 independente de N; f 1:speedup N. Supõem frações corretas e nenhuma despesa paralela; não são promessa para programas reais.

## Limites

checkpoint-limit: Trabalho fixo, frações entre 0 e 1, N 1..256, partição perfeita e overhead zero. Não simula threads, escalonamento, coerência ou turbo; tempo normalizado não é segundos medidos.

## Múltipla escolha e justificativa dupla

Correta: C.

A: O teto depende de f; overhead pode reduzir muito o resultado real.

B: Só a fração f é dividida por N; a parte serial não encolhe.

C: No limite paralelo de custo zero sobra T 0.2.

D: O N pode exceder 5, mas a fração serial continua 0.2; limite não vem do controle da interface.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
