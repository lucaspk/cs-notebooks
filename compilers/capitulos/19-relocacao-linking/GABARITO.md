# Gabarito — Relocação e linking

## Pré-teste
pretest: Não: referências contêm nomes pendentes e offsets que dependem do layout final.

## Exemplo trabalhado
worked-observation: 101 é baseA+offset 1; o valor103 vem de baseB102+offsethelper0+addend1. São papéis distintos.

## Previsão
predict: Imagem[7,103,9]. Adicionar word 8 ao fim de A faz B começar103 e a referência vira104.

## Comparação
compare: Sem export, helper só existe localmente em B e A não o encontra. Duplicação tem candidatos demais; não resolvido tem nenhum visível.

## Transferência
design-transfer: Por exemplo endereço_alvo+addend-(endereço_do_local+1) se a convenção contar a partir da próxima palavra. É preciso especificar largura e ponto de referência antes de aplicar.

## Checkpoint
checkpoint-explain: Layout fixa bases; resolução escolhe definição por local/global; relocação grava endereço+addend. Ausente:addr missing sem export correspondente; duplicado:dois exports main em módulos distintos.

## Múltipla escolha e justificativa dupla
Correta: C.
A: Confunde endereço onde gravar com endereço referenciado.
B: O contrato exige somar o addend explicitamente.
C: Correta: B começa após duas palavras de A, e a referência inclui+1.
D: Este formato aplica endereços absolutos, não PC-relative ou relativos a A.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Linker didático de palavras, endereço relocado em±1000000 e base 0..10000. Sem alinhamento, seções, weak/visibility, busca em arquivos de biblioteca ou relocação relativa. Imagem não é executável nativo; apontar além do conteúdo não é automaticamente rejeitado, pois addends são apenas inteiros neste formato.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
