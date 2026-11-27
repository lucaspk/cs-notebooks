# Gabarito — Escopos e tabela de símbolos

## Pré-teste
pretest: Não: cada declaração pode introduzir uma identidade distinta em outro bloco.

## Exemplo trabalhado
worked-observation: let cria b1_x; a expressão lê b0_x mas o destino é outro binding.

## Previsão
predict: Saídas 3 e 2. Sem let, a atribuição altera b0_x para 3; saídas 3 e 3 e há só um binding.

## Comparação
compare: y fora do bloco não resolve em nenhum mapa ativo. Isso independe de executar o programa; o erro semântico antecede seus efeitos.

## Transferência
design-transfer: Renomear a declaração b1_x e somente usos anotados b1_x. O x no inicializador está ligado a b0_x e deve permanecer.

## Checkpoint
checkpoint-explain: Sombreamento usa bloco interno, redeclaração repete let no mesmo mapa e falha, atribuição atualiza binding existente. Identidades únicas preservam escopos quando blocos viram uma sequência de IR.

## Múltipla escolha e justificativa dupla
Correta: A.
A: Correta: b0_x está visível e b1_x ainda não foi introduzido.
B: Não há variáveis implícitas nem inicialização automática com zero.
C: Busca léxica consulta os escopos atuais/externos, não declarações futuras arbitrárias.
D: O contrato do inicializador consulta o ambiente anterior à declaração.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Não há closures, hoisting de declarações, imports ou escopo dinâmico. A tabela é do programa analisado e não mostra frames reais. Binding estático não fixa endereço físico. O analisador para na primeira falha.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
