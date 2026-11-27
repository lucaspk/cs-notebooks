# Gabarito — Blocos básicos e fluxo de controle

## Pré-teste
pretest: Não: jump/jz podem mudar o próximo endereço simbólico.

## Exemplo trabalhado
worked-observation: Sem jump, o fluxo cairia no ramo falso e executaria efeitos que a fonte não permite.

## Previsão
predict: A saída é0,1 na fonte com n=2. O jump do fim do corpo retorna ao bloco do teste; jz tem saída para corpo e para fim.

## Comparação
compare: Com n=0, não há print no corpo; o CFG continua estruturado com retorno porque não prova o valor da condição.

## Transferência
design-transfer: Teste com ramos sucesso/falha; sucesso vai à saída, falha incrementa e volta ao teste; esgotamento também vai à saída. O desenho depende das regras explicitadas, não de um trace único.

## Checkpoint
checkpoint-explain: Líder inicia região linear; bloco agrupa; sucessor indica destino possível. Um ramo false de um if(true) pode constar no CFG sem ser visitado.

## Múltipla escolha e justificativa dupla
Correta: B.
A: Arestas possíveis não implicam execução de todos os caminhos.
B: Correta: CFG estrutural e execução concreta respondem perguntas diferentes.
C: false está na IR como constante; construção do CFG não faz essa otimização.
D: Grafo de controle não pressupõe paralelismo.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: CFG conservador da IR restrita, sem exceções, chamadas, retornos antecipados ou saltos indiretos. Não demonstra alcançabilidade semântica exata. Rótulos consecutivos podem formar blocos pequenos; não são ciclos de CPU.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
