# Gabarito — Raft: recuperação

## Pré-teste

Não. Se votou em um termo, o voto deve sobreviver; caso contrário pode conceder dois candidatos no mesmo termo. Reinício não cria um termo novo.

## Previsão

Sem perda, nega B e reconstrói15. Perda de voto permite B, quebrando restrição de voto. Sem rebuild, estado15 recebe add5 outra vez e vira20.

## Comparar cenários

Com disco correto e rebuild falso há replay duplicado, mas não voto novo. Com perda total há voto disponível e ausência de log2; o valor restaurável fica10. São defeitos diferentes com remédios distintos.

## Múltipla escolha e justificativa dupla

A correta. B combina estado atualizado com posição atrasada e duplica comando não idempotente. C permite segundo voto no mesmo termo.

## Aplicação mínima

Exigir estado e índice coerentes, publicação atômica e replay só após o índice persistido. Uma queda antes usa o checkpoint anterior com sufixo; depois usa o novo. Não misturar metadado de uma versão com estado de outra.

## Checkpoint: explicar

Log preserva decisões/comandos para recuperação e comparação. Posição aplicada vincula o estado materializado ao prefixo executado; a existência do comando no log não informa se um efeito externo já aconteceu.

## Checkpoint: transferir

Não. O serviço externo precisa de contrato de identidade/deduplicação ou outra coordenação de efeito; consenso interno e replay não tornam o ACK externo atômico com a aplicação local.

Critério: exigir condições, evidência concreta e justificativa causal; resposta só numérica é parcial. Aceitar desenhos equivalentes que declarem as hipóteses e preservem o contrato. Não aceitar extrapolação deste modelo finito como prova universal ou garantia de produção.
