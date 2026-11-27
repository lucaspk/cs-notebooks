# Gabarito — HTTP: da URL à resposta

## Pré-teste (`pretest`)

Não. DNS, abertura TCP/TLS, RTT da requisição e processamento podem ocorrer antes do corpo.

## Previsão (`predict`)

Padrão: primeiro byte 170 ms e total 250 ms. Corpo dobrado: primeiro byte continua 170 e total 330. Com conexão pronta: primeiro byte 60, total 140; com corpo dobrado, total 220.

## Comparar (`compare`)

Cache DNS elimina apenas resolução numa conexão nova. Reuso elimina DNS, TCP e TLS neste cenário. Processamento 200 acrescenta 180 ms à espera e ao total. Só trocar status não altera os parâmetros de custo.

## Múltipla escolha (`mc-why`, `mc-others`)

C. A distribui indevidamente custo do corpo por etapas anteriores; B vincula segurança ao tamanho; D confunde desempenho do transporte com semântica/status de aplicação.

## Transferência (`design`)

Instrumentar cada etapa e seus marcos, separar reutilização e cache, medir RTT e espera no servidor quando possível. Otimizar corpo não remove custo de abertura ou processamento; investigar a etapa que domina antes de concluir.

## Checkpoint (`checkpoint`)

DNS guarda resolução; cache HTTP guarda respostas/representações e não é simulado. Reuso economiza DNS/TCP/TLS. 404 significa resposta HTTP sem recurso encontrado, não falha de transporte. Duração ideal ms=bytes×8/(Mbit/s×1000).
