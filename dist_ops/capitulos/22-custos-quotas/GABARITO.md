# Gabarito — Custos e quotas

## Pré-teste

Não. Orçamento nesta conta é comparação de gasto previsto; quota é limite de quantidade. Nenhum equivale a capacidade física reservada. Alguns produtos oferecem ações adicionais associadas a orçamento, mas elas exigem configuração e contrato próprios, ausentes aqui.

## Previsão

Total16,40 UM:15,00 compute+0,40 armazenamento+1,00 saída. Orçamento10 gera alerta mas pedido3 continua dentro da quota4. Pedido5 com10h custa26,40 UM e cabe em30, porém excede quota4. Não declarar gasto real para um pedido que o modelo não executa.

## Comparar cenários

Horas20: compute30,00 e total31,40 UM; armazenamento e saída não mudaram. Saída100 com padrão: compute15,00+0,40+10,00=25,40. Quota2/orçamento100: barato para o orçamento mas fora da quota. Quota6/orçamento1: cabe na quota e excede orçamento. Nenhum cenário prova capacidade física.

## Múltipla escolha e justificativa dupla

A correta: separa dimensões e identifica unidades. B transforma alerta em mecanismo de bloqueio não implementado. C transforma preço estimado em autorização e reserva física, o que não se segue da conta. Estimativa também omite componentes que podem ser relevantes.

## Aplicação mínima

Exigir instância-hora incluindo coexistência temporária, GiB-período e GiB-saída, componentes adicionais como backup/logs/requests/NAT e incerteza. Explicar margem e responsável por alertas; bloqueio exige política/automação real com efeitos de disponibilidade avaliados. Não usar tarifas fictícias como recomendação de produto ou orçamento de produção.

## Checkpoint: explicar

Só compute depende das horas neste contrato; armazenamento tem período fixo declarado e saída depende do volume informado. Duplicar um fator de um termo não duplica a soma de termos independentes. Se período/volume também mudar, precisa fornecer nova hipótese, não multiplicar tudo sem unidade.

## Checkpoint: transferir

Adicionar tentativas/requisições, volume por chamada, transferência regional/externa, duração extra, filas/logs e recuperação, com tarifas do contrato real quando disponível. Retries podem elevar demanda e custo durante falha; limitar tentativas, concorrência e filas, preservando prioridade do serviço e observabilidade. Nenhum preço real é inferido desta conta.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
