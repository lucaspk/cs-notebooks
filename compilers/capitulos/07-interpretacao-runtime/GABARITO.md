# Gabarito — Interpretação e runtime

## Pré-teste
pretest: Não: a árvore é estrutura; executar exige escolher fluxo e manter estado/efeitos.

## Exemplo trabalhado
worked-observation: O teste ocorre antes de cada volta, inclusive a que encerra o laço. O print final está depois dele e usa x=4.

## Previsão
predict: Saída [1,2,3,4], x=4. Com x<1, o corpo nunca roda e só o print final emite 1.

## Comparação
compare: x+0 mantém a condição e o limite aborta; o limite por si só não prova todos os laços infinitos. -7/3 produz -2, truncando para zero.

## Transferência
design-transfer: Registrar sequência de prints, estado relevante e sucesso/falha. Uma versão que divide por zero antes do fim não é equivalente a outra que retorna, ainda que uma saída anterior coincida.

## Checkpoint
checkpoint-explain: Para x=0 e limite2, corpo imprime 0 e1, termina com x=2. Limite é recurso do simulador; término requer argumento sobre progresso e duração depende de implementação/máquina.

## Múltipla escolha e justificativa dupla
Correta: C.
A: O interpretador não executa corpos para validá-los dinamicamente.
B: Visitar uma construção no frontend não executa seus efeitos.
C: Correta: condição falsa evita o corpo, e o comando seguinte executa.
D: false decide o laço, não é comando de término global.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Runtime interpretado pequeno sem heap, threads, I/O externo ou funções na gramática. Saídas são valores acumulados, não stdout real. O frontend analisa tudo antes de executar; falhas abortam o lab sem devolver uma execução parcial completa. Passos AST não medem tempo.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
