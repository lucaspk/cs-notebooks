# Gabarito — Convenção de chamada

## Pré-teste
pretest: Não: só o acordo da convenção determina quais valores sobrevivem.

## Exemplo trabalhado
worked-observation: O chamador salva/restaura R2 ou recomputa41; caller-saved autoriza scratch no chamado.

## Previsão
predict: Com preservação50, sem16; c=4 passa pela pilha.

## Comparação
compare: Com c10, retorno 15 e resultado correto56, incorreto22. Ambos precisam concordar onde localizar cada argumento, para não ler outro dado como c.

## Transferência
design-transfer: DefinirR0,R1,R2 como argumentos, escolher onde ficará o temporário vivo e esclarecer registradores de retorno/preservação. Caller e callee devem aplicar o mesmo mapeamento.

## Checkpoint
checkpoint-explain: Endereço aponta continuação; valor retornado é9; temporário41 pertence ao caller. Caller-saved exige ação do caller; callee-saved exige restauração pelo callee. O lab não valida uma ABI de plataforma.

## Múltipla escolha e justificativa dupla
Correta: A.
A: Correta: a responsabilidade de preservar valor vivo é do chamador nesse contrato.
B: Isso seria uma regra callee-saved diferente da apresentada.
C: Scratch é temporário permitido ao chamado; não conserva automaticamente.
D: Restaurar o registrador de retorno pode apagar o resultado recém-produzido.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: ABI inventada, sem ISA, alinhamento real, unwind, varargs, FFI ou chamadas nativas. FP e endereço de retorno aparecem como estrutura conceitual. Funções não são aceitas pelo parser Caderno; este é um simulador separado de protocolo.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
