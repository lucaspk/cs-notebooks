# Gabarito — Objetos e símbolos

## Pré-teste
pretest: Não: referências simbólicas podem ser preservadas para a etapa de ligação.

## Exemplo trabalhado
worked-observation: Zero é espaço reservado; helper ainda não foi localizado no conjunto final e o addend precisa ser aplicado.

## Previsão
predict: Palavras[7,0], main offset 0, relocação offset 1 helper+1. Inserir outro word antes de addr desloca a relocação para 2.

## Comparação
compare: Sem export, main continua local e definido. Repetir main: falha como duplicação local; visibilidade não torna duplicações internas aceitáveis.

## Transferência
design-transfer: Locais têm espaço de nomes por módulo. Se ambos exportarem temp, este linker rejeita definição global duplicada; não escolhe silenciosamente.

## Checkpoint
checkpoint-explain: Conteúdo são palavras; símbolo associa nome a offset; export publica; relocação indica correção. Linker conhece layout e símbolos de múltiplos módulos.

## Múltipla escolha e justificativa dupla
Correta: B.
A: Exportação é escolha de interface, não condição de todo rótulo local.
B: Correta: a relocação registra referência e ponto de aplicação.
C: Objetos não executam funções para resolver endereços.
D: Zero é placeholder; a ligação ainda precisa resolver o símbolo.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Formato inventado em palavras, sem seções reais, instruções nativas, relocação PC-relative, weak symbols ou debug info. Valores word/addend limitados a±100000, fonte1000 caracteres, símbolos ASCII. Referências externas só serão resolvidas em linking.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
