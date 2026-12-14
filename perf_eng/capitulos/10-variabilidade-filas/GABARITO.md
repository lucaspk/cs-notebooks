# Gabarito — Variabilidade e filas

## Pré-teste

Não; concentração, ordem, correlação e bordas podem mudar a espera.

## Previsão

Regular/d0:0;rajadas/d0:4. Regular/d6 longo primeiro:esperas0/4/0/4/0/4,média2. Curto primeiro:0/0/4/0/4/0,média4/3. Em todos os casos soma48 e serviço médio8.

## Comparação

Com g20,s8,d0 regular tem0 e rajadas4, mesmo com folga nominal. A segunda requisição do par aguarda8; ociosidade entre pares não apaga essa espera. Para outros g calcular agenda em vez de assumir ranking universal.

## Múltipla escolha e justificativa dupla

A correta. B confunde trabalho por par16 com serviço por requisição8. C confunde intervalo nominal de chegada com resposta e ignora fila.

## Aplicação mínima

Aceitar agendas com n/soma iguais e cálculos coerentes, indicando fronteiras. Os exemplos regular/rajadas são válidos se explicarem o empate de chegadas e as esperas.

## Checkpoint: explicar

Espera já ocorreu antes da conclusão; ociosidade futura só atende futuras chegadas. Ordem altera quem bloqueia quem e o corte do lote pode excluir efeitos que apareceriam em repetição indefinida.

## Checkpoint: transferir

Pedir séries temporais de chegadas, intervalos e serviços, concorrência, filas e correlação com pausas; médias de taxa/demanda sozinhas não descrevem rajadas nem caudas.

Critério geral: exigir unidades, fronteira e população consistentes. Propostas alternativas são válidas quando justificam hipóteses e demonstram os cálculos; não inferir capacidade ou causalidade real a partir da fórmula.
