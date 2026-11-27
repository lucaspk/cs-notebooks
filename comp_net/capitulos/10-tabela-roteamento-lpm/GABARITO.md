# Gabarito — Roteamento por prefixo mais longo

## Pré-teste (`pretest`)

A ordem não representa especificidade. Uma rota abrangente no topo pode ocultar uma mais específica se o algoritmo parar cedo.

## Previsão (`predict`)

10.0.1.130 passa de /25 R-específico para /24 R-LAN. 192.0.2.20 fica sem rota e é descartado ao remover /0.

## Comparar (`compare`)

127 pertence a 10.0.1.0/24, mas não a 10.0.1.128/25; 128 pertence a ambas e vence /25. Sem /25 os dois usam /24. /8 tem menos bits fixos.

## Múltipla escolha (`mc-why`, `mc-others`)

C. A confunde ordem com LPM; B confunde maior bloco com maior prefixo; D esquece que a entrada precisa corresponder antes de competir.

## Transferência (`design`)

10.0.1.0/24 → R-LAN e 10.0.1.128/25 → R-específico. Sem outras rotas, 10.0.2.1 não corresponde e é descartado.

## Checkpoint (`checkpoint`)

Usa IP de destino e comprimento dos prefixos correspondentes. /0 vence quando não existe correspondência mais específica. Sem correspondência não há encaminhamento; ICMP é assunto do próximo bloco, não prova de entrega de erro.
