# Gabarito — RAM: endereço e conteúdo

## Pré-teste

pretest: Não; identidade da localização e valor guardado são conceitos independentes.

## Previsão

predict: [8, 3, 7, 1]; antigo 8. Endereço 0 permanece 8.

## Comparação

compare: Leitura mantém[8, 3, 8, 1] e devolve 8; escrita gera[8, 3, 7, 1]. Endereço 4 é fora de uma lista de 4 células e deve ser rejeitado.

## Transferência

design-transfer: Usar[8, 3, 8, 1], escrever 7 no endereço 2 e exigir que endereço 0 continue 8, todas demais células preservadas e tamanho igual.

## Checkpoint

checkpoint-explain: Memória de entrada preservada; nosso modelo copia a lista, e a leitura não altera conteúdo nem tamanho.

## Limites

checkpoint-limit: RAM simulada até 64 bytes; sem retenção entre novas avaliações, temporização, barramentos, bancos, refresh ou tradução virtual. O botão de escrita gera novo cenário a partir da lista inicial; não representa armazenamento persistente.

## Múltipla escolha e justificativa dupla

Correta: C.

A: O modelo permite seleção direta da posição.

B: Não há SSD ou mapeamento para disco neste lab.

C: Índice 1 seleciona a segunda célula.

D: O endereço identifica localização, não valor.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
