# Gabarito — Parser e árvore de sintaxe

## Pré-teste
pretest: Não: parênteses que apenas repetem o agrupamento já imposto podem ser descartados.

## Exemplo trabalhado
worked-observation: O valor 2+3 já forma uma expressão completa sem operadores externos; a AST binary permanece.

## Previsão
predict: Dois filhos diretos: let x e block. O block contém let y e print y, netos do program.

## Comparação
compare: Sem } falha em eof esperando fechamento de bloco; sem expressão falha ao encontrar ; onde se esperava operando.

## Transferência
design-transfer: Guardar tokens/trivia/comentários e intervalos de origem ou uma árvore concreta. A AST abstrata atual perde essa informação de apresentação.

## Checkpoint
checkpoint-explain: Lexer agrupa caracteres; parser reconhece construções; AST representa estrutura. Espaços/parênteses redundantes preservam; 2+3*4 versus (2+3)*4 muda.

## Múltipla escolha e justificativa dupla
Correta: D.
A: Espaços não chegam como tokens; delimitadores são consumidos sem virar todos nós.
B: Endereços de máquina não são parte desta fase nem desta fonte sem x.
C: Executar ou dobrar constantes é uma etapa posterior; o parser preserva a expressão.
D: Correta: a estrutura retém comando, operação e operandos.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: AST pequena, sem árvore concreta, comentários preservados, recuperação de erro ou intervalos completos. Profundidade sintática limitada a 80. Parsear não resolve nomes nem verifica tipos; o lab exibe estrutura, não validade completa.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
