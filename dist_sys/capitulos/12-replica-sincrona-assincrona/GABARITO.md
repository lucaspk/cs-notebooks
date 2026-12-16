# Gabarito — Replicação síncrona e assíncrona

## Pré-teste

Não. Depende da etapa confirmada, durabilidade e sobrevivência da cópia exigida. Síncrono não protege perda conjunta irrestrita.

## Previsão

C7: assíncrono ACKs1,2; preserva1; perde confirmada2. Durável ACK1, preserva1, perde nenhuma. Aplicado sem ACK, preserva1. C8 com ACK local preserva1,2 e não perde confirmadas; a terceira ainda nem foi gravada.

## Comparar cenários

C7: durável confirma1; aplicado não confirma, mas1 preservada. C9: durável confirma1; aplicado confirma1; ambos preservam1,2, e2 não confirmada. ACK aplicado é mais tardio. Confirmação durável pode anteceder a aplicação; outras réplicas nem são modeladas.

## Múltipla escolha e justificativa dupla

C correta sob armazenamento do seguidor preservado. A confunde durabilidade, aplicação e qualquer réplica. B extrapola além das falhas toleradas e das duas cópias.

## Aplicação mínima

Exigir contrato de ACK, falha tolerada e sobrevivente. Para incerteza, identidade de operação e reconciliação posterior; não supor que falta de ACK reverte escrita.

## Checkpoint: explicar

ACK local em5 precede persistência remota8, criando janela de perda de v2 se C7. v1 durável4 mas ACK aplicado9 dá escrita preservada sem confirmação quando C7.

## Checkpoint: transferir

Delimitar crash de processo, perda de nó/disco/zona e falha correlacionada; etapa exata e cópias exigidas; promoção correta sem antigo escritor; armazenamento realmente durável. Não estender garantia além das hipóteses.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
