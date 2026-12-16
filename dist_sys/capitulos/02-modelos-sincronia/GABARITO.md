# Gabarito — Modelos de sincronia

## Pré-teste

Uma observação é amostra, não limite universal. Exigir hipótese ou contrato temporal para a garantia.

## Previsão

p=3 produz 13 ms e timeout em D=12; D=13 cobre o limite 2×5+3. No assíncrono, a mesma agenda pode ocorrer, mas B/S não fornecem garantia aplicável.

## Comparar cenários

s=14 não coberto; s=15 coberto. d=6 viola B=5, mesmo que a resposta caiba em D maior. Prazo do cliente não corrige contrato falso.

## Múltipla escolha e justificativa dupla

B correta sob as hipóteses. A confunde observação com limite; C ignora prazo curto, atraso e hipótese violada. O lab nem injeta crash.

## Aplicação mínima

Exigir unidade, limite por trajeto/processamento, prazo contado desde envio e tratamento explícito de violação. Aceitar contratos alternativos justificados.

## Checkpoint: explicar

12 ms atende a agenda padrão; 13 ms cobre as agendas permitidas. Uma execução não testa universalmente uma garantia.

## Checkpoint: transferir

A pausa viola a hipótese de processamento limitado. Timeout permanece evidência de falta de confirmação; não identifica sozinho crash.

Critério: exigir relação entre evidência, regra e hipótese. Aceitar desenhos alternativos justificados; resposta parcial nomeia o resultado mas precisa explicar a condição que o sustenta.
