# Gabarito — Backpressure e admissão

## Pré-teste

Não: medir desde a oferta e contabilizar recusas e espera externa.

## Previsão

Rejeitar:2 atendidas/6 recusadas/fim20. Adiar:8/0/fim80/espera externa210.

## Comparação

Com gap10 o servidor acompanha ofertas e não precisa recusar ou adiar; limite8 internaliza toda espera na rajada.

## Múltipla escolha e justificativa dupla

B correta: Adiar preserva as oito ofertas e desloca parte da espera para fora. A ignora seis recusas no modo rejeitar. C ignora serviço e fila, ambos com custo positivo.

## Aplicação mínima

Exigir limite de ambas as filas, recusa observável, reação do produtor e prazo fim a fim.

## Checkpoint: explicar

O relógio iniciado depois da admissão omite a espera anterior.

## Checkpoint: transferir

Taxa oferecida, admitida, recusada, sucesso útil e latência fim a fim da mesma população.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
