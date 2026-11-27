# Gabarito — Wi-Fi: tempo no ar e espera compartilhada

## Pré-teste (`pretest`)

Sim. Se os demais precisam do mesmo canal, uma transmissão mais longa pode consumir oportunidades e aumentar espera, mesmo sem perdas ou limitação de banda externa.

## Previsão (`predict`)

Com 1 4 1, overhead 1 e ocupação 0: E1 0–2, E2 2–7, E3 7–9. Com ocupação 50%: E1 0–4, E2 4–14, E3 14–18. Com 1 1 1, sem ocupação: E3 4–6, espera 3 ms menor que os 7 ms anteriores.

## Comparar (`compare`)

Wi-Fi padrão termina em 27 ms; fio em 12 ms. No fio o overhead e a ocupação externa do canal de rádio não se aplicam. A banda de Internet não elimina disputa local, tempo de propagação ou custo do servidor.

## Múltipla escolha (`mc-why`, `mc-others`)

C. A inventa prioridade por comprimento do IP; B conclui perda remota só pela espera; D atribui redução de TTL ao switch e mistura encaminhamento IP com acesso ao meio.

## Transferência (`design`)

Observar ocupação do canal, tempos/taxas por cliente e latência até o gateway; comparar com latência no uplink e tempo de resposta do servidor sob carga controlada. Cabo ou canal não sobreposto pode retirar carga daquele domínio de airtime, mas exige cobertura/capacidade e não corrige gargalo remoto.

## Checkpoint (`checkpoint`)

Taxa física descreve transmissão no enlace; airtime é duração de uso do rádio; espera é tempo até conseguir transmitir; goodput conta apenas dados úteis por tempo total. Rodízio foi uma regra artificial, não justiça real. Fio pressupõe links separados sem uplink ou servidor compartilhado limitante.
