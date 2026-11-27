# Gabarito — Registradores e bordas de clock

## Pré-teste

pretest: Sim; armazenar último valor distingue um elemento de memória de uma função combinacional sem estado.

## Previsão

predict: 5, 2, 2. Nas bordas desabilitadas o estado anterior é preservado.

## Comparação

compare: Para 7:1; 9:1; 3:1 resulta 7, 9, 3; a captura da segunda borda muda e a terceira sobrescreve com 3.

## Transferência

design-transfer: Um enable de escrita independente; manter D disponível sem capturá-lo quando o registrador deve conservar Q.

## Checkpoint

checkpoint-explain: Q depende da história e do enable, não só do D atual. Não modela atrasos, setup/hold nem circuitos físicos.

## Limites

checkpoint-limit: Bytes 0..255 e até 64 bordas; entradas estáveis e bordas ideais. Sem reset assíncrono, metastabilidade, atraso ou simulação de clock físico. Todos os eventos listados são bordas positivas.

## Múltipla escolha e justificativa dupla

Correta: B.

A: Enable controla a escrita no registrador, não apenas a visibilidade da saída.

B: Enable controla a captura, mantendo o estado quando 0.

C: Não foi especificado sinal de reset.

D: Isso descreveria transparência, fora do registrador de borda do contrato.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
