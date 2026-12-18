# Gabarito — Orquestração

## Pré-teste

Sim: a intenção persistida não é a instância particular. Sem controlador executando, a exclusão pode deixar déficit; apagar a instância não é mudar o número desejado.

## Previsão

Após a exclusão: A; depois A,N1; depois A,N1,N2. Duas criações e nenhuma nas duas passagens finais. Os novos caches estão vazios e cache-B foi perdido. A contagem foi restaurada, não o conteúdo.

## Comparar cenários

Quota2: A,N1 e déficit1, com recusas posteriores. Controlador desligado: só A, sem tentativas. API inacessível: só A, com espera por observação/acesso. Não concluir falta de capacidade apenas por ausência de criações; comparar motivo registrado.

## Múltipla escolha e justificativa dupla

A correta: laço depende de condições e separa contagem de dados. B transforma intenção em garantia incondicional e ignora execução/permissão/capacidade. C confunde substituição de instância com continuidade de identidade e armazenamento local.

## Aplicação mínima

Exigir quantidade desejada persistida, contagem observável, criação limitada e condição de déficit com motivo. Dados duráveis devem ter armazenamento/replicação e recuperação próprios, não cache efêmero; acesso à API e recusa de criação são evidências distintas. Não aceitar “Kubernetes cuida de tudo” como plano de persistência.

## Checkpoint: explicar

A decisão deve partir da diferença atual. Reaplicar a mesma intenção após convergir não pode aumentar contagem indefinidamente. Idempotência das ações e tratamento de concorrência exigem contratos adicionais em uma implementação real; não foram provados pela agenda serial.

## Checkpoint: transferir

Não. É necessário identificar a operação e consultar seu resultado durável, considerando resposta perdida. Reposição não revela se o pagamento já ocorreu. Repetir requer identidade estável/deduplicação e eventualmente reconciliação com o destino; não inferir exactly-once de reposição automática.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
