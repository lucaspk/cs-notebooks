# Gabarito — 06 · Fencing tokens

## Pré-teste

Não. O recurso precisa aplicar a regra; um cliente pausado pode continuar enviando seu token antigo e ignorar a concessão nova.

## Previsão

Atômico: valor20,maior2,sem escrita antiga após nova. Separado e sem validação: valor10,maior2,violação. O maior token não valida retroativamente uma aplicação feita sem a regra correta.

## Comparar cenários

Com atômico e esquecimento: B grava20/max2, reinício apaga max, A1 passa e termina10/max1. Invertendo A antes B, B2 termina20 e não há regressão neste traço, mas a ordem adversa continua violando: evidência positiva isolada não prova segurança geral.

## Múltipla escolha e justificativa dupla

C correta. A não faz o destino recusar nada. B abre janela check→uso em que uma época maior pode ser aplicada; é a corrida TOCTOU do experimento.

## Aplicação mínima

Exigir emissor monotônico correto, validação/efeito/maior token na mesma unidade durável e ID por operação para replay na mesma época. Não confundir maior token com identidade única de cada comando.

## Checkpoint: explicar

A checa contra0 e guarda sim; B2 aplica e atualiza maior2; A usa o sim antigo e grava10 sem comparar de novo. Atualizar maior com max conserva2, mas a corrupção do valor já aconteceu.

## Checkpoint: transferir

Não. O destino deve entender e rejeitar autoridade obsoleta atomicamente com o efeito, ou oferecer outro contrato idempotente/reconciliável adequado. Campo ignorado não protege. Banco local não inclui automaticamente o envio externo.

Critério de correção: exigir condição, evidência do histórico e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
