# Gabarito — Seleção de instruções

## Pré-teste
pretest: Não: a capacidade do alvo pode exigir várias instruções para uma operação.

## Exemplo trabalhado
worked-observation: STORE guarda o resultado já calculado. Ordem errada das cargas muda operandos não comutativos;8-3 não é3-8.

## Previsão
predict: Saída10; altura máxima2. mul carrega dois valores antes de operar e guardar.

## Comparação
compare: Saída-2 para divisão truncada; JZ consome condição e só um ramo executa. As saídas devem concordar com IR/AST sem comparar contadores como tempo.

## Transferência
design-transfer: Reconhecer add com um operando constante e verificar suporte/faixa do imediato; preservar ordem e efeitos. O alvo atual não tem essa instrução, seria extensão.

## Checkpoint
checkpoint-explain: Seleção implementa uma operação no alvo; otimização busca uma forma equivalente mais adequada. t=add a b vira quatro instruções; ao final da sequência a pilha fica vazia.

## Múltipla escolha e justificativa dupla
Correta: C.
A: Um destino não elimina a necessidade de dois operandos.
B: SUB retira b primeiro e calcula primeiro-carregado menos segundo; a ordem invertida produz b-a.
C: Correta: os operandos chegam à pilha na ordem semântica e o resultado é guardado.
D: SUB encontra pilha sem os operandos, causando underflow.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Máquina de pilha fictícia, sem código nativo, bytes, cache ou ciclos. A tradução mantém muitas LOAD/STORE sem otimização. Limite6000 instruções alvo; contadores não são comparáveis diretamente aos passos AST/IR. Funções/chamadas não fazem parte desta gramática.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
