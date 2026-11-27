# Gabarito — Congestionamento e janela de envio

## Pré-teste (`pretest`)

Não. Espaço no receptor não mede capacidade de enlaces, filas ou competição no caminho.

## Previsão (`predict`)

Primeira perda na rodada 4: envia 8, aceita 6, perde 2; próxima cwnd 1 e limiar 4. Com limiar 2, após alcançar 2 a janela cresce de 1 em 1, não dobra indefinidamente.

## Comparar (`compare`)

Orçamento maior tolera janelas maiores antes da perda. Reduzir limiar antecipa crescimento aditivo; transição de fase por sucesso não reinicia cwnd, enquanto perda/timeout a reinicia em 1 no modelo.

## Múltipla escolha (`mc-why`, `mc-others`)

B. A confunde cwnd com memória do receptor; C troca controle de envio por semântica de ordenação; D transforma sintoma em prova exclusiva de causa.

## Transferência (`design`)

Medir RTT e variação sob carga, ocupação de filas quando disponível, taxa oferecida, utilização dos enlaces, competição e erros de interface; contrastar perda com pressão de fila e com outras causas possíveis.

## Checkpoint (`checkpoint`)

rwnd limita recepção; cwnd limita pressão do emissor sobre a rede. Para 8 em voo, limiar max(2,4)=4 e cwnd 1. Crescimento aditivo testa aumentos menores; não garante ausência de perda.
