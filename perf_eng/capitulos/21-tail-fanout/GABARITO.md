# Gabarito — Cauda e fan-out

## Pré-teste

Não: é preciso a distribuição conjunta, a estrutura do grafo e o tipo de agregação.

## Previsão

Independentes:65,61% no orçamento,40,951 ms de média. Compartilhados:90%,19 ms. k1 tem10% de cauda; k10 independente tem1−0,9^10≈65,132%.

## Comparação

p1%:k1 tem P95=10; k10 independente tem chance rápida0,99^10≈90,438%,logo P95=100. Compartilhados mantém P95=10.

## Múltipla escolha e justificativa dupla

A correta: A requisição só é rápida se todos os quatro ramos forem rápidos. B assume que percentis se somam; a operação aguarda o máximo. C ignora que o evento qualquer ramo lento pode crescer com o número de ramos.

## Aplicação mínima

Exigir fronteira, orçamento inclusivo, todos os ramos necessários e preservação dos dados. Não somar percentis nem descartar ramo necessário.

## Checkpoint: explicar

Paralelismo descreve sobreposição temporal; causas comuns podem alinhar lentidões.

## Checkpoint: transferir

Traces alinhados por requisição, durações conjuntas, filas e recursos comuns; percentis marginais isolados não medem correlação.

Critério geral: exigir unidades, fronteira, população e hipóteses explícitas. Aceitar propostas alternativas que preservem resultado e justifiquem cálculos; não inferir comportamento real apenas da simulação.
