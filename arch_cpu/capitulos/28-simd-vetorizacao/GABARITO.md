# Gabarito — SIMD e caudas vetoriais

## Pré-teste

pretest: Não; é preciso tratar o resto com máscara ou trecho escalar, não acrescentar acessos inválidos.

## Previsão

predict: Três grupos; o último tem uma lane ativa. Resultados 3..11.

## Comparação

compare: Grupos 5, 2, 1 respectivamente; a contagem depende de n e L, não do incremento. Menos grupos não prova aceleração real, pois memória e controle também têm custo.

## Transferência

design-transfer: Não. Dependência entre elementos pode impedir vetorização direta ou exigir algoritmo específico; é preciso provar independência e aliasing.

## Checkpoint

checkpoint-explain: Faltam cargas/armazenamentos, banda, alinhamento, largura suportada, custo de máscara e dependências; contagem é estrutural ideal.

## Limites

checkpoint-limit: Até 64 inteiros, L 1..16, operação independente de incremento e aritmética Number dentro dos limites. Não emite SIMD real, não testa ISA ou alinhamento e não mede desempenho; lanes inativas não processam dados extras.

## Múltipla escolha e justificativa dupla

Correta: D.

A: Resultado precisa preservar todos elementos.

B: Máscara/cauda evita acesso inválido.

C: SIMD usa mesma operação em dados distintos; não é MIMD.

D: Teto(5/4)=2 e 5 mod 4=1.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
