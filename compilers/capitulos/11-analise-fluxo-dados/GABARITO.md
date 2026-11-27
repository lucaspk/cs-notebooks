# Gabarito — Análise de variáveis vivas

## Pré-teste
pretest: Não: uma redefinição pode matar o valor antes de qualquer leitura.

## Exemplo trabalhado
worked-observation: A instrução fornece novo x aos sucessores; não precisa do x anterior, salvo se o operando também o ler.

## Previsão
predict: O primeiro x é sobrescrito antes de print. O valor novo de x está vivo até print; o antigo não cruza a redefinição.

## Comparação
compare: IN/OUT estabilizam por propagação de nomes. No laço, a necessidade da condição seguinte retorna ao corpo; rodadas não são iterações concretas.

## Transferência
design-transfer: Liveness aponta destinos não usados; é preciso verificar efeitos, falhas e contrato da operação. Apagar print ou divisão potencialmente falha pode mudar o comportamento.

## Checkpoint
checkpoint-explain: print x usa{x}, define{}. Necessidade de qualquer sucessor exige preservar x no predecessor. O algoritmo de análise termina num ponto fixo mesmo para um programa cujo while não termina.

## Múltipla escolha e justificativa dupla
Correta: C.
A: Ausência de efeito externo não elimina dependências de dados.
B: O valor antigo de x é morto pela definição; não basta unir todos os nomes.
C: Correta: USE={t}, DEF={x}; OUT menos DEF é {y}.
D: Ignora operandos lidos e valores de outros nomes necessários adiante.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Análise conservadora por instrução da IR pequena, sem aliases, ponteiros ou exceções no CFG. Nome vivo não significa célula física ocupada para sempre. Informação de liveness sozinha não prova que uma instrução pode ser removida, especialmente se pode falhar.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
