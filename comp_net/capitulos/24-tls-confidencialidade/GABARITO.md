# Gabarito — TLS: canal protegido e identidade do servidor

## Pré-teste (`pretest`)

Não: certificado validado liga identidade ao canal, sem avaliar honestidade. Observadores ainda podem ver IPs, tamanho e tempo do tráfego; conteúdo protegido não implica invisibilidade.

## Previsão (`predict`)

TLS válido com alteração: handshake conclui, mas registro falha e não é entregue. Nome divergente: handshake aborta antes de dados de aplicação. Nenhum deles entrega conteúdo alterado como se íntegro fosse.

## Comparar (`compare`)

HTTP não oferece a verificação criptográfica do canal: alteração pode chegar. TLS detecta a alteração. Servidor enganoso mantém canal autenticado e protegido, mas pode mentir no conteúdo. Cadeia/nome/validade não se aplicam ao caminho sem TLS; o seletor de servidor enganoso também não muda esse rastro simplificado.

## Múltipla escolha (`mc-why`, `mc-others`)

D. A confunde identidade do servidor com autorização do usuário; B confunde integridade no transporte com veracidade; C confunde conteúdo cifrado com ocultação de metadados.

## Transferência (`design`)

Cliente→proxy e proxy→serviço são canais distintos. O proxy vê conteúdo ao encerrar o primeiro. Proteger o segundo com TLS e validação de identidade apropriada, mais controle de acesso. Handshake e gestão de confiança custam recursos/operação, mas ignorar validação remove garantia de identidade em vez de corrigir o nome ou a cadeia.

## Checkpoint (`checkpoint`)

Confidencialidade protege contra leitura no caminho; integridade detecta alteração; autenticação vincula servidor à identidade esperada. Login identifica usuário; autorização decide permissões. TLS não assegura disponibilidade, honestidade do endpoint ou proteção do dado depois de entregue.
