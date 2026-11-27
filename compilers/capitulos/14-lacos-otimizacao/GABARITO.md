# Gabarito — Laços e movimento de código

## Pré-teste
pretest: Não: cálculo constante pode falhar em um caminho de zero voltas.

## Exemplo trabalhado
worked-observation: No corpo, dividir exige que o laço tenha entrado; antes do teste essa condição deixa de proteger a operação.

## Previsão
predict: Zero voltas: dentro0 divisões/total0, sem guarda1 divisão/falha, com guarda0 divisões/total0. Quatro voltas/divisor 2: total20 em todas;4 divisões dentro e1 nas antecipadas.

## Comparação
compare: Falhar em todas não prova mesma ordem de efeitos: antecipar pode falhar antes de prints que a versão original executaria. O modelo não contém esses efeitos.

## Transferência
design-transfer: Leitura de relógio/arquivo pode mudar por volta e ter efeitos/falhas. Exigir operandos estáveis, operação pura e segura ou guarda equivalente, além de preservar ordem relevante.

## Checkpoint
checkpoint-explain: Invariância fala de operandos; especulação segura fala de poder executar mais cedo/mais vezes sem diferença; guarda conserva existência da execução. Redução de divisões é contagem de operações, não benchmark.

## Múltipla escolha e justificativa dupla
Correta: B.
A: Invariância de operandos não garante que a operação deveria ser executada.
B: Correta: a guarda conserva o requisito de pelo menos uma volta.
C: Muda a semântica de falha da operação.
D: Introduz uma iteração inexistente e pode introduzir efeitos.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Microalgoritmo separado, sem transformação automática da IR. Sem efeitos dentro do corpo além da soma e da divisão; posição de falhas em programas mais amplos exige análise extra. Contador mede divisões, não tempo ou ganho real de máquina. Nenhum laço de arquivo/threads é executado.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
