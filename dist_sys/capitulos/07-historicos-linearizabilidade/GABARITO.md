# Gabarito — Históricos e linearizabilidade

## Pré-teste

Não para esse registrador linearizável, na ausência de outra escrita: o término da escrita impõe precedência. Não confundir “atomicidade aparente” com durabilidade.

## Previsão

Sem sobreposição e retorno0: não há testemunha. Com sobreposição e retorno0: r→w. Retorno1: w→r explica os dois casos.

## Comparar cenários

A restrição w→r é obrigatória quando a leitura começa em5; na sobreposição ela não é imposta. A leitura0 pode ser posicionada antes da escrita dentro dos intervalos.

## Múltipla escolha e justificativa dupla

B correta. A ignora tempo real entre clientes. C descreve parte do contrato sequencial, que é mais fraco; não a exigência adicional de linearizabilidade.

## Aplicação mínima

Exigir estado inicial, valores e intervalos, uma permutação completa e leitura da última escrita. Rejeitar ordem que inverta operações sem sobreposição.

## Checkpoint: explicar

Testemunha demonstra compatibilidade deste histórico com a especificação. Outras execuções, falhas e operações não foram exploradas.

## Checkpoint: transferir

Coletar identidade do cliente/rota, invocação/resposta da escrita e da leitura, valor inicial, retornos e outras escritas. Uma leitura0 iniciada após ACK de x=1 refuta o contrato se não houver escrita posterior que a explique.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
