# Gabarito — Inteiros e complemento de dois

## Pré-teste

pretest: Não; largura finita limita a faixa. Descartar dígitos altera a interpretação quando a soma não cabe.

## Previsão

predict: Soma matemática 9, padrão 1001, valor com sinal −7, overflow verdadeiro e carry falso.

## Comparação

compare: 6+3 dá −7 com overflow em 4, mas 9 sem overflow em 8. −1+1 dá 0 sem overflow em ambas, embora tenha carry.

## Transferência

design-transfer: A soma módulo 256 ézero; testar 255 antes do incremento ou somar em largura maior e checar faixa permite sinalizar overflow. Não interpretar o bit alto como sinal.

## Checkpoint

checkpoint-explain: −8+−1=−9 não cabe; padrões 1000+1111 retêm 0111=7. Ambos negativos com resultado positivo evidenciam overflow.

## Limites

checkpoint-limit: Palavras de 2 a 16 bits, operandos inteiros representáveis. Carry é calculado sobre padrões sem sinal; não modela flags de uma ISA específica, exceções de linguagem ou comportamento de overflow de C.

## Múltipla escolha e justificativa dupla

Correta: B.

A: Em complemento de dois o bit alto tem peso−8.

B: A faixa com sinal termina em 7; a soma 8 não cabe.

C: A soma matemática é 8; −8 é a leitura do padrão truncado.

D: Aqui não sai carry da palavra, apesar do overflow com sinal.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
