# Gabarito — 01 · Acordo, validade e progresso

## Pré-teste

Não. Ausência de decisão não é desacordo, mas também não demonstra término. Separar segurança observada de garantia de progresso para execuções admissíveis.

## Previsão

A0/B1: acordo falso, validade verdadeira, ambos decidiram. A2/B2: acordo verdadeiro, validade falsa, ambos decidiram. Nenhum decide: acordo/validade preservados vacuamente, conclusão ainda não observada.

## Comparar cenários

Com propostas1/1, decisões0/0 continuam iguais, mas0 não foi proposto: validade falha. Ao remover só decisão de A, B0 continua inválida; não há desacordo e já não há duas decisões. Os controles descrevem históricos alternativos, não rollback do mesmo histórico.

## Múltipla escolha e justificativa dupla

A correta: segurança não foi violada por este silêncio finito. B confunde ausência com desigualdade. C extrapola um prefixo para todo o futuro e todos os algoritmos.

## Aplicação mínima

Exigir conjunto de propostas e destinatários corretos, irrevogabilidade e hipóteses de término. Exemplo de validade apenas: propostas0/0 e decisões1/1. Exemplo de acordo: propostas0/1 e decisões0/1; os dois valores têm origem válida.

## Checkpoint: explicar

Igualdade em2/2 é insuficiente se2 nunca foi proposto. Sem decisões, não existe evidência de violação de acordo, mas o requisito de eventualmente concluir ainda precisa de execução/hipóteses apropriadas.

## Checkpoint: transferir

Faltam eventos de proposta/decisão vinculados à nova configuração e regra de escolha/autoridade. Igualdade de estado inicial pode ser coincidência ou ausência de trabalho; não comprova decisão nem aplicação de novo valor.

Critério de correção: exigir condição, evidência do histórico e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
