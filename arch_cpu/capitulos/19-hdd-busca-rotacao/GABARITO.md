# Gabarito — HDD: busca e rotação

## Pré-teste

pretest: Posição da cabeça e setor, filas e padrão de acesso influenciam; tamanho não descreve todo custo.

## Previsão

predict: Meia volta 5 ms; total 7.5 ms. Uma volta completa seria 10 ms, não a média assumida.

## Comparação

compare: A segunda sequência tem busca acumulada maior; rotação média e número de requisições iguais. Transferência é parcela distinta, somada e não multiplicada pela distância.

## Transferência

design-transfer: Menor deslocamento da cabeça; aguardar agrupamento/reordenar pode aumentar latência de algumas requisições. Política de filas pertence ao SO e não é simulada.

## Checkpoint

checkpoint-explain: É parâmetro didático linear; busca real não é linear universal e depende de dispositivo, distância e agendamento.

## Limites

checkpoint-limit: Até 64 trilhas 0..999, busca linear fictícia, rotação média independente por requisição, transferência fixa. Sem cache de dispositivo, filas, geometria real ou medição; não prevê latência de produto comercial.

## Múltipla escolha e justificativa dupla

Correta: C.

A: Transferência é parâmetro independente; só a parcela de rotação depende diretamente de RPM.

B: Distância e velocidade de busca não mudam ao variar somente RPM neste modelo.

C: Rotação média é 30000/RPM.

D: Deslocamento mecânico usa parâmetro de busca separado.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
