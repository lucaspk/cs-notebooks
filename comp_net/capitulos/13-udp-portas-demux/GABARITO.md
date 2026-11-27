# Gabarito — UDP, portas e demultiplexação

## Pré-teste (`pretest`)

Não. A porta pertence ao contexto de endereço local e protocolo; IPs diferentes podem usar o mesmo número. O modelo não representa dois sockets concorrendo pelo mesmo vínculo.

## Previsão (`predict`)

Trocar só 9000 por 9001 seleciona Métricas A. Com 9000, ordem 3,2,1 e perda de 2, Telemetria A recebe amostra-3 e amostra-1, como datagramas separados.

## Comparar (`compare`)

IPs diferentes selecionam Telemetria A ou B mesmo com porta 9000. Agenda duplicada entrega 2,1,2,3; as duas cópias de 2 chegam. Porta 9002 não encontra socket: host alcançado não significa aplicação receptora.

## Múltipla escolha (`mc-why`, `mc-others`)

D. A transfere para UDP ordenação que ele não garante; B inventa retransmissão e deduplicação; C confunde datagramas com fluxo de bytes orientado a conexão.

## Transferência (`design`)

Identificador de emissor, número de sequência e, se necessário, época de reinício; guardar janela/conjunto recente e lacunas por emissor. Detectar não recupera: exigir retenção e retransmissão/ACK ou outra política se o requisito pedir recuperação. Tratar reordenação antes de declarar perda definitiva; uma nova porta só muda o destino.

## Checkpoint (`checkpoint`)

IP local de destino e porta UDP, nas hipóteses declaradas. 40000 identifica o ponto de origem; servidor recebe em 9000 ou 9001. As três garantias não existem no UDP básico. Sem socket, nenhum dado chega à aplicação; diagnóstico ICMP não é garantido nem simulado.
