# Gabarito — HTTP/3 e QUIC: independência entre streams

## Pré-teste (`pretest`)

Não. QUIC fornece streams confiáveis e recupera bytes necessários; UDP é o suporte, sem oferecer essas garantias sozinho.

## Previsão (`predict`)

Com perda: HTTP/1.1 serial A=120/B=160; HTTP/2 A=120/B=120; HTTP/3 A=120/B=42. Sem perda: HTTP/1.1 A=41/B=81; HTTP/2 e HTTP/3 A=41/B=42. A espera serial continua, e o bloqueio adicional por buraco deixa de existir.

## Comparar (`compare`)

Duas conexões HTTP/1.1 isolam perda entre sockets: A=120/B=40 nos defaults, com custo de conexões adicionais. HTTP/3 usa uma conexão com streams independentes na ordenação, A=120/B=42. UDP bloqueado indisponibiliza o caminho HTTP/3, sem fallback simulado. B ainda pode sofrer por banda, congestionamento, dependências de cabeçalhos/aplicação ou perda de seu próprio stream.

## Múltipla escolha (`mc-why`, `mc-others`)

A. B transfere ao UDP garantias implementadas pelo QUIC/TLS; C remove uma função obrigatória de transporte; D confunde independência de streams com desistência de confiabilidade.

## Transferência (`design`)

Negociar protocolos suportados e permitir alternativa HTTP/2/TCP quando apropriado, medindo seleção, falhas e tempos. Comparar distribuição de latência, conexões e carga com recursos equivalentes. Múltiplas conexões custam handshakes/estado e podem competir de modo diferente; aplicação ou compressão de cabeçalhos também pode introduzir dependências.

## Checkpoint (`checkpoint`)

Stream HTTP identifica uma troca lógica; TCP entrega bytes ordenados da conexão inteira. QUIC fornece streams, recuperação, controle de fluxo/congestionamento e integra TLS para chaves/identidade/proteção. Sem perdas cruzadas pode não haver ganho; UDP bloqueado, banda, servidor lento, perda no próprio stream ou dependências podem dominar.
