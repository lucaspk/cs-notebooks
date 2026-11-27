# Gabarito — Código morto e efeitos

## Pré-teste
pretest: Não: cálculo pode falhar ou produzir efeito mesmo com resultado ignorado.

## Exemplo trabalhado
worked-observation: Liveness ainda considerava o uso pela copy que existia no código de entrada. Após removê-la, uma nova análise pode descobrir que sua fonte não é mais necessária.

## Previsão
predict: A copy de x=1 é morta; a copy de x=2 chega a print. A divisão por zero permanece e z morto não autoriza removê-la.

## Comparação
compare: Fold pode provar2*3=6 e produzir const, removível se morta; para 1/0 recusa dobrar e mantém a falha. A tabela distingue removidos e conservados.

## Transferência
design-transfer: I/O pode alterar mundo, bloquear ou falhar. É preciso especificar efeitos, dependências de ordem e exceções, não apenas se o destino é lido.

## Checkpoint
checkpoint-explain: const 1 sem usos é removível. div1,0 com destino ignorado não. Usar a análise original pode deixar instruções extras, mas cada removida satisfaz condição segura; incompletude não quebra correção.

## Múltipla escolha e justificativa dupla
Correta: A.
A: Correta: const não lê fontes nem pode produzir falha no contrato validado.
B: Multiplicação pode falhar por resultado inseguro, portanto o algoritmo a conserva.
C: A divisão pode falhar; destino morto não apaga esse comportamento.
D: print é um efeito externo ao estado de temporários.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: DCE restrita a const/copy, com fonte definida por construção. Não remove aritmética potencialmente falha, prints, ramos ou laços. Liveness é conservadora; uma passagem não busca ponto fixo de todas as remoções. Não aceita IR arbitrária como prova de segurança.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
