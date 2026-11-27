# Gabarito — Sequência, ACK e ordem

## Pré-teste (`pretest`)

Não. Dados posteriores a um buraco podem ser guardados, mas a interface de fluxo em ordem não os libera antes dos bytes faltantes.

## Previsão (`predict`)

ACKs: 1000,1000,1300,1300,1400. Novos bytes liberados: 0,0,300,0,100. A cópia de 2 não é entregue novamente.

## Comparar (`compare`)

1 3 4 termina com ACK 1100 e 100 bytes liberados; acrescentar 2 avança ACK a 1400 e libera mais 300. A segunda cópia de 2 na lista ordenada não acrescenta bytes.

## Múltipla escolha (`mc-why`, `mc-others`)

C. A usa maior posição observada apesar do buraco; B conta segmentos em vez de bytes contíguos; D ignora a confirmação cumulativa do prefixo já recebido.

## Transferência (`design`)

Prefixo de comprimento e depois o corpo de cada registro, com parser acumulando bytes até completar o tamanho; aceitar delimitador com escape bem definido. Não assumir um receive por send.

## Checkpoint (`checkpoint`)

Confirma recepção contígua no transporte, não leitura da aplicação. Duplicatas de segmentos não duplicam bytes do fluxo. Segmentação, junção de leituras e tamanhos de buffer podem alterar as fronteiras visíveis.
