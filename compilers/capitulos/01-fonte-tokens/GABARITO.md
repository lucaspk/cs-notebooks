# Gabarito — Da fonte aos tokens

## Pré-teste
pretest: Não. É preciso uma regra de agrupamento e uma tabela de palavras reservadas; igualdade de letras não determina o papel do trecho.

## Exemplo trabalhado
worked-observation: Em let x=12;, 1 está no índice 6, 2 no 7 e ; no 8. O token num inicia em 6 e ocupa dois caracteres.

## Previsão
predict: letter é id; são cinco tokens sem eof: let, letter, =, 7, ;. Comentário não adiciona token, mas desloca a posição de eof.

## Comparação
compare: Espaços mudam at, sem mudar categorias. Trocar letter por let gera token reservado let; a declaração fica inválida sintaticamente, mas o lexer ainda termina.

## Transferência
design-transfer: Consumir todo o identificador e depois comparar a grafia completa com a tabela reservada. Busca por substring coloriria parte de letter indevidamente.

## Checkpoint
checkpoint-explain: Categoria id e grafia x podem se repetir em posições distintas; não resolvem a declaração. let x = ; tem tokens válidos, mas falta a expressão.

## Múltipla escolha e justificativa dupla
Correta: A.
A: Correta: print é reservado, total é identificador, == e 12 são unidades máximas e eof encerra.
B: Espaço separa print de total; não é removido para colar palavras.
C: O reconhecimento de == precede o de = isolado.
D: A sequência inteira de dígitos forma um literal, não um token por dígito.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Léxico ASCII de uma linguagem pequena, não o JavaScript do navegador. Não há Unicode em nomes, strings nem comentários de bloco. Posições são índices de unidades UTF-16 da fonte; os caracteres aceitos como tokens têm uma unidade. Fonte até 2000 caracteres. Reconhecer tokens não prova validade sintática ou semântica.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
