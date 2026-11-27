# Gabarito — Pipeline integrado

## Pré-teste
pretest: Não: é uma evidência local, sujeita a casos não cobertos e erros compartilhados.

## Exemplo trabalhado
worked-observation: Antes do teste, s é a soma dos inteiros0..i-1 e i conta voltas concluídas; inicialmente i0/s0 e cada volta preserva essa relação.

## Previsão
predict: Saída[6]; otimizar pode mudar IR e passos, mas não prints. Passos AST, IR e pilha já diferem por definição.

## Comparação
compare: Para n=0..6, a referência n(n-1)/2 é independente. Sombreamento cria bN_i distintos; mudar o i interno não deve alterar o externo.

## Transferência
design-transfer: Um if interno declara i sem tocar externo; prever impressões por rastreio manual. Para-7/3, esperar-2 por truncamento, não-3. Referência independente detecta bugs comuns entre traduções.

## Checkpoint
checkpoint-explain: Tokens preservam unidades; AST preserva agrupamento; análise fixa nomes/tipos; IR preserva ordem/efeitos; alvo preserva instruções. Um backend nativo emitiria objetos para ligação e carga; nossos modelos de objeto/ABI não fazem parte desta tradução executável.

## Múltipla escolha e justificativa dupla
Correta: B.
A: Muitos testes aumentam confiança, mas não equivalem a prova universal.
B: Correta: combina mecanismos de detecção e explicita o alcance da conclusão.
C: Uma redução que muda observáveis viola correção, independentemente da contagem.
D: Um exemplo cobre apenas seu caminho e entrada.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Pipeline restrito Caderno sem funções, código nativo ou formato objeto compartilhado com os outros cadernos. Execuções bem-sucedidas comparam saídas, não semântica completa de qualquer programa. Falhas e limites precisam de testes próprios. Sem navegador real: a validação usa Node, VM de scripts clássicos e análise estática.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
