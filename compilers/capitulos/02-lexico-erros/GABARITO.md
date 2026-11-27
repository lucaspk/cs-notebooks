# Gabarito — Erros léxicos e posições

## Pré-teste
pretest: Não: a posição localiza a detecção; um delimitador ausente antes dela pode ter deslocado a expectativa. Neste lexer, caracteres inválidos são detectados diretamente.

## Exemplo trabalhado
worked-observation: // muda o estado de leitura: o restante da linha deixa de participar de tokens; não corrige uma expressão que ficou incompleta antes do comentário.

## Previsão
predict: Falha léxica @ no índice 16. Com +, os tokens terminam e a declaração/print são sintaticamente válidos.

## Comparação
compare: Retirar @ e usar + termina o léxico; retirar ; ainda termina o léxico, mas o parser esperará ;. Literal fora da faixa é léxico numérico.

## Transferência
design-transfer: Informe léxico, posição e caractere não reconhecido; explique que nomes aceitam ASCII/letra/_ e não normalize silenciosamente para outro identificador.

## Checkpoint
checkpoint-explain: @ isolado falha no léxico; print 3 sem ; falha na sintaxe; // @ é comentário válido. Como a varredura lança ao primeiro erro, o resto nem é classificado.

## Múltipla escolha e justificativa dupla
Correta: B.
A: A regra de comentário retira esse trecho da procura de tokens.
B: Correta: // começa comentário até fim da linha; eof segue.
C: Declarações e usos de nomes são verificados depois do léxico.
D: O contrato não converte caracteres de comentário em números.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: O lexer para na primeira falha e não implementa recuperação incremental. Não há colunas visuais, graphemes, dicas de IDE ou múltiplos diagnósticos. Limite de 2000 caracteres e literais inteiros seguros; comandos podem continuar inválidos após uma tokenização bem-sucedida.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
