# Gabarito — Ponto flutuante e arredondamento

## Pré-teste

pretest: Não. A quantidade de padrões é finita e a base importa; existem valores entre dois representáveis.

## Previsão

predict: 16777216 é exato; 16777217 arredonda para 16777216 pela regra de empate para par usada na conversão.

## Comparação

compare: 0.5 tem erro zero; 0.1 tem erro positivo de aproximadamente 1.49e−9; 16777217 tem erro−1. O valor−0 preserva bit de sinal 1, embora a exibição decimal possa mostrar 0.

## Transferência

design-transfer: Inteiros em centavos com faixa verificada ou decimal exato; declarar escala e regras de arredondamento. Um inteiro também tem limite, e frações de centavo precisam contrato.

## Checkpoint

checkpoint-explain: Faixa é magnitude representável; precisão é resolução entre vizinhos; erro absoluto é módulo de armazenado−entrada. 16777217 mostra resolução insuficiente sem esgotar a faixa.

## Limites

checkpoint-limit: A entrada já é Number binário64; o erro exibido é relativo a esse Number, não ao real decimal ideal. Conversão float32 por DataView, arredondamento padrão; entradas finitas até 1e38. Não simula uma FPU, exceções de hardware ou todas operações IEEE754.

## Múltipla escolha e justificativa dupla

Correta: C.

A: Float32 tem 32 bits totais e precisão normal de 24 bits com o 1 implícito; 2^24 é exato, os vizinhos exigem espaçamento 2.

B: O expoente cobre a magnitude; a fração limita a resolução.

C: A precisão é finita; trata-se de arredondamento entre vizinhos.

D: A faixa de float32 é muito maior que 255.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
