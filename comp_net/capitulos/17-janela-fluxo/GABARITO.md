# Gabarito — Janela de fluxo e buffer receptor

## Pré-teste (`pretest`)

Sim. Se o buffer enche e o receptor anuncia zero, envio normal fica limitado mesmo em um caminho sem perda.

## Previsão (`predict`)

Leitura 0: envia 8 na primeira rodada e zero nas seguintes, ACK 1008. Leitura 2: libera 2 no início da segunda rodada e envia mais 2.

## Comparar (`compare`)

Buffers 4 e 8 permitem um primeiro lote maior ou menor; depois ambos param sem leitura. Antes do envio há espaço recém-liberado; após preencher, o espaço anunciado volta a zero.

## Múltipla escolha (`mc-why`, `mc-others`)

D. A confunde confirmação TCP com processamento da aplicação; B ignora o limite imposto pelo receptor; C confunde ACK com leitura e liberação do buffer.

## Transferência (`design`)

Medir bytes recebidos/confirmados, ocupação, janela anunciada, taxa de leitura e tempo de processamento; comparar com perdas/RTT sem concluir que todo atraso é congestionamento. Aplicar limites de fila e ritmo de consumo compatíveis, sem usar crescimento ilimitado de buffer como solução.

## Checkpoint (`checkpoint`)

Receptor anuncia rwnd; emissor mantém cwnd. ACK não prova consumo. max(0,min(8,6)−4)=2 bytes novos.
