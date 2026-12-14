# Gabarito — Profiling e caminho crítico

## Pré-teste

Não se houver sobreposição; usar dependências e início/fim.

## Previsão

Paralelo: parede80, CPU20, soma90. Serial: parede90, CPU20, soma90. A100/f2=50 fica abaixo de B60; parede80, ramo B.

## Comparação

Reduzir A para20 mantém parede80; isoladamente reduzir B para30 com A40 reduz parede para60. O máximo, não a soma dos ramos, governa a junção.

## Múltipla escolha e justificativa dupla

A correta. B ignora sobreposição e o ramo B. C trata espera como CPU e produz valor sem sentido; CPU local continua20.

## Aplicação mínima

Aceitar desenho com fronteiras, CPU, dependências e intervalos; coletar CPU para processamento e spans/esperas para parede. Priorizar o trecho que limita o caminho relevante, checando correção.

## Checkpoint: explicar

Somar intervalos sobrepostos conta o mesmo tempo de parede mais de uma vez. Enquanto aguarda I/O, a aplicação pode não usar CPU e ainda atrasar o cliente.

## Checkpoint: transferir

Distinguir tempo inclusivo/exclusivo, reconstruir hierarquia e caminho crítico, sem somar pai+filha como custos disjuntos; verificar unidades e fronteira.

Critério geral: exigir unidades, fronteira e população consistentes. Propostas alternativas são válidas quando justificam hipóteses e demonstram os cálculos; não inferir capacidade ou causalidade real a partir da fórmula.
