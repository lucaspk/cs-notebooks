# Gabarito — Replicação com líder

## Pré-teste

Não. ACK local não espera persistência nem aplicação remota. Mesmo persistência remota pode preceder visibilidade.

## Previsão

Em8: seguidor durável até2, aplicado1; líder2. Em10: seguidor durável2, aplicado2; líder3 (terceira gravação em9).

## Comparar cenários

Em7 com rota líder:2, seguidor:1. lag1/apply2: aplicações4,8,12, então em7 ainda1. apply6 com lag1: aplicações8,14,20, então em7 é0; atraso de aplicação acumula mesmo com rede rápida.

## Múltipla escolha e justificativa dupla

A correta. B confunde fases distintas. C exige versão ainda não recebida/aplicada; terceira chega em12 e aplica em14.

## Aplicação mínima

Exigir posição mínima conhecida e verificação de aplicação, ou rota que assegure requisito sob hipóteses. Discutir espera/indisponibilidade em vez de prometer sempre leitura atual sem custo.

## Checkpoint: explicar

Escrita2 ordenada após1, persistida no líder5, seguidor8, aplicada no seguidor10. Ordem não faz essas etapas simultâneas.

## Checkpoint: transferir

Comparar posição confirmada pelo cliente, recebida/persistida no seguidor e aplicada. Dado durável mas ainda não aplicado pode aparecer depois; atraso não equivale a perda.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
