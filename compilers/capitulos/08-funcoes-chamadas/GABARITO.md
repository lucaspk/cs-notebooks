# Gabarito — Funções e pilha de chamadas

## Pré-teste
pretest: Sim: ativações distintas da mesma definição podem coexistir em frames separados.

## Exemplo trabalhado
worked-observation: O argumento3 e a continuação multiplicar por3, além do destino de retorno.

## Previsão
predict: n=4 gera 24 e cinco frames; n=0 gera 1 e um frame.

## Comparação
compare: Chamadas descem até a base; retornos desempilham LIFO. Um único n sobrescrito perderia os valores necessários sem guardar outro estado equivalente.

## Transferência
design-transfer: Cada frame guarda n e a continuação somar n. Para n=4, resultado10, pico 5 frames. A organização de chamadas/retornos permanece.

## Checkpoint
checkpoint-explain: Função é definição; chamada é evento; frame é ativação. Há multiplicação após a chamada recursiva, portanto não está em posição de cauda. É simulador separado e não altera a gramática.

## Múltipla escolha e justificativa dupla
Correta: D.
A: fat(0) é uma chamada ativa, mesmo executando apenas o caso-base.
B: Somar argumentos não é fatorial; cada ativação tem seu próprio estado.
C: A multiplicação pendente impede tratar esta recursão como cauda; a pilha cresce.
D: Correta: chamadas4,3,2,1,0 totalizam cinco ativações.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Modelo explícito de fatorial, não execução de funções escritas pelo aluno. Sem closures, exceções, otimização de cauda ou chamadas nativas. Entrada0..10 mantém aritmética exata. A linguagem Caderno dos capítulos anteriores não contém funções; o lab ilustra runtime separadamente.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
