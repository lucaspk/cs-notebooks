# Gabarito — Capacidade e objetivos de serviço

## Pré-teste

Não. Filas, variabilidade e erros podem violar objetivos antes do teto.

## Previsão

Defaults:50/100 passam,maior100. Serviço4:teto250;50,100,200 passam;250 reprova por igualdade sem folga.

## Comparação

Limite1 rejeita sob taxas elevadas; latência das admitidas pode cair, mas recusas entram no erro. Mesmo erro100% não remove a condição de folga.

## Múltipla escolha e justificativa dupla

C correta: Usar todas as ofertas no orçamento de erro e P95 das admitidas, com fronteiras declaradas. A ignora P95, falhas e falta de folga, aprovando apenas por vazão. B exclui recusas do denominador, embora elas sejam ofertas sem sucesso.

## Aplicação mínima

Exigir denominadores explícitos, recusas+timeouts, distribuição de admitidas, margem e validação sob carga representativa sem prometer extrapolação.

## Checkpoint: explicar

A grade deixa intervalos sem observar; a simulação é finita e idealizada. Refinar grade e examinar regime/variabilidade.

## Checkpoint: transferir

Rajadas, serviços longos e falhas podem consumir folga; pedir distribuição, filas, tendências, duração representativa e repetição controlada.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
