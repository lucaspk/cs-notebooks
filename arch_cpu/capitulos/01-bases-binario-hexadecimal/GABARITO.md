# Gabarito — Bases: binário e hexadecimal

## Pré-teste

pretest: Não. Zero à esquerda não contribui; largura e valor são informações diferentes.

## Previsão

predict: 26=16+8+2, bits 4, 3, 1: 00011010 e 1A. Não cabe em 4 bits, cujo máximo é 15.

## Comparação

compare: 8 bits: 00011010; 5 bits: 11010. Mesmos pesos não nulos, valor 26. Em 4 bits há rejeição em vez de truncamento para 10.

## Transferência

design-transfer: A=1010 e 5=0101: 10100101. Posições 7, 5, 2, 0, contadas da direita a partir de zero.

## Checkpoint

checkpoint-explain: Cada posição tem duas escolhas independentes: 2^w padrões. Incluindo zero, o maior é 2^w−1; em 8 bits é 255.

## Limites

checkpoint-limit: Palavras de 1 a 16 bits e valores até 65535; só inteiros sem sinal. Bases são notações para o mesmo valor; o modelo não representa codificações de texto, sinais elétricos ou instruções reais.

## Múltipla escolha e justificativa dupla

Correta: A.

A: A soma é 1 × 8+0 × 4+1 × 2+0 × 1.

B: A base declarada é dois, não dez.

C: O bit na posição 1 também contribui 2; não basta contar só o maior peso.

D: A palavra foi declarada sem sinal; complemento de dois é outro contrato.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
