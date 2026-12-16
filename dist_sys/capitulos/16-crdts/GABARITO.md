# Gabarito — CRDTs

## Pré-teste

Não. Mensagens podem repetir estados completos que já representam os mesmos eventos. Distinguir estado e operação é essencial.

## Previsão

Máximo: sempre[3,2], consulta5. Soma com uma cópia:[3,2],5; três cópias:[9,6],15. O teto4 falha até com contagem correta5.

## Comparar cenários

Nos dois modos X/Y concordam porque recebem o mesmo multiconjunto, mas só máximo preserva5 quando há cópias. A4/B4 e teto5: máximo dá8, embora cada origem local caiba; invariante global falha.

## Múltipla escolha e justificativa dupla

B correta. A reconta eventos em snapshots repetidos. C perde contribuição da origem cujo estado é descartado.

## Aplicação mínima

Exigir incrementos apenas, IDs estáveis, componentes persistentes e entrega eventual. Teto pode requerer coordenação/distribuição prévia de direitos; decremento exige outro tipo e prova de propriedades.

## Checkpoint: explicar

Incremento muda apenas componente própria; merge usa máximo; consulta soma o vetor. Idempotência evita que uma cópia repetida gere contagem nova.

## Checkpoint: transferir

Convergência determina estado comum, não autorização para exceder recurso finito. Decisões locais podem ser conjuntamente inválidas; precisam de protocolo apropriado para o invariante.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
