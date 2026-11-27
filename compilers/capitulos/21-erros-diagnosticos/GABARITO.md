# Gabarito — Diagnósticos por fase

## Pré-teste
pretest: Não: separar a fase reduz a área de investigação e explicita a regra quebrada.

## Exemplo trabalhado
worked-observation: 1 e0 são int, portanto / tem operandos válidos; o valor zero do divisor falha ao executar.

## Previsão
predict: A fonte inicial print 1/0 passa léxico/sintaxe/tipos e falha execução. print 1 passa todas e emite1.

## Comparação
compare: Falhas anteriores impedem analisar as posteriores. Um @ pode impedir até a construção da AST; corrigir ele revela o próximo problema.

## Transferência
design-transfer: Informe semântica, nome y e índice; explique que nenhum binding visível foi encontrado. Uma sugestão de grafia pode ser hipótese, não correção aplicada silenciosamente.

## Checkpoint
checkpoint-explain: @ é léxico; print 1 sem; é sintaxe; print y é semântica; print 1/0 é execução. Cada aprovação verifica um subconjunto de propriedades; limite só corta simulação finita.

## Múltipla escolha e justificativa dupla
Correta: A.
A: Correta: nome x resolve, mas os tipos dos operandos não satisfazem a regra de +.
B: Variável local não é símbolo externo de objeto e este pipeline não chega a linking.
C: true é palavra reservada válida.
D: A forma binary é sintaticamente reconhecida; a exigência de int é posterior.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Diagnóstico do primeiro erro em linguagem pequena, sem sugestões automáticas, recuperação ou número de linha/coluna visual. O pipeline do lab termina no interpretador; linking tem seu próprio formato nos capítulos18–20. Contador é proteção da simulação.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
