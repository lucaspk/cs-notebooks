# Gabarito — Relógios físicos

## Pré-teste

Não. Relógios podem ter offsets diferentes; comparar leituras sem limite de erro pode inverter eventos.

## Previsão

g=2: A=[9,11],B=[11,13], tocam, sem ordem estrita inferível. g=3: A=[9,11],B=[12,14], A antes.

## Comparar cenários

ε=1 é violado pelos erros ±3. Intervalos menores com hipótese falsa não aumentam confiança; o lab sinaliza garantia inválida.

## Múltipla escolha e justificativa dupla

A correta. B confunde incerteza com simultaneidade; C ignora offsets e o exemplo 13/9.

## Aplicação mínima

Exigir limite e validade, intervalos e indicação de ordem indeterminada. Aceitar fontes alternativas de sincronização com hipóteses explícitas; não exigir que exista relógio perfeito.

## Checkpoint: explicar

Simulador sabe t e g. Participantes dispõem de leituras e limite assumido; só podem concluir ordem quando intervalos válidos se separam estritamente.

## Checkpoint: transferir

Uma escrita mais antiga pode vencer por relógio adiantado. Declarar limites, regra de desempate e semântica de negócio; timestamp maior não prova causa nem correção da resolução.

Critério: exigir relação entre evidência, regra e hipótese. Aceitar desenhos alternativos justificados; resposta parcial nomeia o resultado mas precisa explicar a condição que o sustenta.
