# Gabarito — TCP: handshake e estados locais

## Pré-teste (`pretest`)

Não. ICMP, um SYN+ACK e uma conexão concluída são evidências diferentes. É preciso considerar o protocolo e o estado local de cada ponta.

## Previsão (`predict`)

Sem recuperação: cliente ESTABLISHED, servidor SYN-RECEIVED. Com recuperação: servidor retransmite SYN+ACK seq=500 ack=101; cliente responde ACK seq=101 ack=501 e servidor passa a ESTABLISHED.

## Comparar (`compare`)

SYN perdido: cliente SYN-SENT e servidor LISTEN. SYN+ACK perdido: cliente SYN-SENT e servidor SYN-RECEIVED. Sem listener e SYN recebido, RST encerra tentativa; com SYN perdido não existe essa resposta explícita.

## Múltipla escolha (`mc-why`, `mc-others`)

A. B troca os momentos de transição; C atribui ao envio a garantia de recepção remota; D confunde detecção por timeout com conhecimento instantâneo da perda.

## Transferência (`design`)

Estabelecimento do transporte não comprova execução ou sucesso de uma operação. Exigir resposta de aplicação com identificador e resultado após concluir a tarefa; correlacionar com a requisição, sem inferir sucesso pelo estado TCP.

## Checkpoint (`checkpoint`)

SYN consome uma posição: ACK espera 101 e 501. Servidor retransmite SYN+ACK; cliente confirma novamente. FIN fecha uma direção: servidor em CLOSE-WAIT ainda pode enviar. TIME-WAIT mantém estado por 2×MSL para tratar segmentos antigos e permitir novo ACK a FIN retransmitido; o lab apenas resume a espera.
