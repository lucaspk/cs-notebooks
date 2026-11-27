# Gabarito — Retransmissão, RTT e temporizador

## Pré-teste (`pretest`)

Não. ACK atrasado, fila e variação do RTT podem ultrapassar o prazo mesmo quando o original chegou.

## Previsão (`predict`)

RTO 1000 ms: sem perda, retransmite em 1000 e ACK original chega em 1500; com perda, ACK da cópia chega em 2500. Sem perda e RTT 500, ACK em 500 sem retransmitir.

## Comparar (`compare`)

O segundo histórico tem maior variação e pode elevar RTO acima do piso, enquanto o estável fica em 1000 ms. Esperar mais evita cópias prematuras, mas adia a recuperação de perda real.

## Múltipla escolha (`mc-why`, `mc-others`)

A. B toma timeout como prova e ignora qual cópia gerou ACK; C elimina margem para variação; D transfere indevidamente deduplicação de bytes do TCP para a aplicação.

## Transferência (`design`)

Instantes de envio inicial, retransmissão, recepção do ACK e, quando possível, chegada no receptor; correlacionar por sequência. Depois de retransmitir, sem timestamps, não se sabe qual envio causou o ACK. Separar estatística de RTT de contagem de timeouts e perda observada.

## Checkpoint (`checkpoint`)

SRTT estima RTT médio suavizado; RTO inclui variação e limites. Dobrar prazo reduz repetição agressiva diante de persistência do atraso/perda. Karn evita atribuir o ACK à cópia errada e contaminar o estimador.
