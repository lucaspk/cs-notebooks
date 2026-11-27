# Gabarito — IR de três endereços

## Pré-teste
pretest: Uma IR facilita análises e múltiplas traduções ao explicitar operações independentes da sintaxe e do alvo.

## Exemplo trabalhado
worked-observation: A add usa o valor produzido pela mul; deve haver uma definição executada antes do uso.

## Previsão
predict: Três const, duas aritméticas, uma copy e um print: sete. +0 acrescenta uma const e uma add antes de otimizar.

## Comparação
compare: Parênteses mudam dependências e saída para 20. t0 pode ser emitido depois de outros nomes; o contrato exige definição anterior no caminho executado.

## Transferência
design-transfer: Constantes8,3,sub; constantes2,1,add; mul dos resultados; print. Sub e add independentes podem trocar ordem se o contrato de falhas/efeitos permitir; a tradução usada conserva esquerda para direita.

## Checkpoint
checkpoint-explain: Explicita temporários, dependências e desvios; ainda não decide registradores/código nativo. Bindings b0_x e b1_x impedem fusão indevida de escopos.

## Múltipla escolha e justificativa dupla
Correta: A.
A: Correta: o formato descreve dependências de valores.
B: Operandos são nomes de valores, não obrigatoriamente posições de memória.
C: O lexer reconhece tokens; a operação pertence à execução/otimização posterior.
D: Temporários de IR não fixam recursos físicos.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: IR didática, sem SSA, ponteiros, heap ou chamadas. Valores são int/bool do contrato Caderno; não são palavras de uma ISA real. Instruções const/copy e snapshots têm custo no modelo, sem tradução direta para ciclos físicos.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
