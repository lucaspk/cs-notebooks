# Gabarito — Registradores e spills

## Pré-teste
pretest: Não: valores com períodos disjuntos podem reutilizar recursos.

## Exemplo trabalhado
worked-observation: O primeiro resultado é operando da multiplicação ainda não executada; sobrescrevê-lo perde informação.

## Previsão
predict: A saída é21 em ambos. Mais registradores podem reduzir spills nesta instância; a alocação é heurística e conservadora, sem garantia de mínimo.

## Comparação
compare: Valores de prints separados permitem reuso após último uso. Desvios exigem analisar múltiplos caminhos e liveness global, fora deste modelo.

## Transferência
design-transfer: Separar trechos vivos pode liberar recursos nas lacunas, mas exige cópias/movimentos e gerenciamento de posições diferentes para o mesmo valor.

## Checkpoint
checkpoint-explain: Nome é identidade simbólica; registrador é recurso do alvo; slot guarda spill. Intervalo único sobreaproxima vidas com redefinições. Interferentes nunca podem ocupar o mesmo registrador no ponto de uso.

## Múltipla escolha e justificativa dupla
Correta: D.
A: Valores iguais em um teste não justificam sobrescrita geral.
B: Números dos temporários não definem liveness.
C: Grafia não prova ausência de interferência; bindings podem coexistir.
D: Correta: um não precisa do recurso enquanto o outro está ativo.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Um bloco sem jump/jz/label,1..4 registradores abstratos e um intervalo por nome. Sem coalescing, expulsão por fim mais distante, splitting, convenções reais ou offsets de pilha. O executador com localizações valida semântica, mas não gera instruções load/store de uma ISA.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
