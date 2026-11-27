# Gabarito — ICMP e diagnóstico

## Pré-teste (`pretest`)

Não. Filtragem, perda no caminho de ida ou volta e destino que não responde a eco também podem produzir silêncio. Não aceitar desligamento como conclusão única.

## Previsão (`predict`)

Com TTL 2, R2 descarta e gera tipo 11/código 0; com retorno e feedback ativos A recebe. Sem retorno A só observa timeout, mesmo com erro gerado em R2.

## Comparar (`compare`)

Sem eco, B recebe mas não gera resposta; sem retorno, gera resposta que não chega. A vê o mesmo timeout. Sem rota em R1, com feedback e retorno, recebe tipo 3/código 0 de R1.

## Múltipla escolha (`mc-why`, `mc-others`)

B. Identifica causa e emissor do erro recebido e prova entrega desse diagnóstico a A. A confunde diagnóstico intermediário com saúde da aplicação; C generaliza observação passada para silêncio futuro; D atribui confiabilidade a ICMP.

## Transferência (`design`)

TTL 1: tempo excedido de R1; TTL 2: de R2; TTL 3: resposta de B, com as hipóteses do modelo. Silêncio pode ser filtragem ou limitação de diagnósticos/retorno, sem falha de encaminhamento de tráfego normal.

## Checkpoint (`checkpoint`)

Echo Reply responde ao eco; tempo excedido informa TTL esgotado; inalcançável informa um impedimento relatado pelo emissor. Nenhum eco testa uma aplicação específica. Aceitar perda de retorno e eco desabilitado, ou outras hipóteses coerentes.
