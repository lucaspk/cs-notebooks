# Gabarito — Gramática, precedência e associatividade

## Pré-teste
pretest: Falta definir precedência: leitura textual não determina a ordem de cálculo.

## Exemplo trabalhado
worked-observation: A raiz é a segunda subtração; o filho esquerdo é a primeira, -(8,3). Isso produz 4.

## Previsão
predict: Sem parênteses, (8-3)-1=4; com eles, 8-(3-1)=6. As raízes e subárvores mudam.

## Comparação
compare: 8/3 trunca para 2 e então 2*3=6. A árvore segue associatividade à esquerda, mas o contrato numérico não é racional.

## Transferência
design-transfer: A raiz de 2^3^2 seria a primeira potência e o filho direito outra potência. A regra do operando direito permitiria o mesmo nível; é uma proposta fora da gramática atual.

## Checkpoint
checkpoint-explain: Precedência: 2+3*4 prioriza *. Associatividade: 8-3-1 agrupa à esquerda. true+1 pode ser parseada, mas + exige int.

## Múltipla escolha e justificativa dupla
Correta: C.
A: Subtração não é associativa: 3 e 7 são resultados diferentes.
B: Recursão do algoritmo não determina a associatividade; o limiar do Pratt controla o lado direito.
C: Correta: a segunda subtração recebe 9-4 como lado esquerdo; resultado 3.
D: O parser preserva a ordem dos operandos, não os ordena.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Pratt parser da linguagem restrita, sem gramática de JavaScript, potência ou chamadas. A árvore exibe sintaxe e posições; não é uma prova geral de equivalência matemática. Inteiros seguros e divisão truncada limitam reescritas.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
