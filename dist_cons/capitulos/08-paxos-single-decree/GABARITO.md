# Gabarito — Paxos single-decree

## Pré-teste

Não: promessa restringe aceitações futuras, mas escolha exige aceitações de uma maioria da mesma proposta. Uma única aceitação também não basta.

## Previsão

b relata X@1; c vazio. A regra escolhe X. Ignorar produz Y e, sem preempção, duas escolhas X e Y: contraexemplo de segurança.

## Comparar cenários

Só a com X não forma maioria. Prepare2 em b,c vazio permite Y, que pode ser escolhido. Quando X já foi escolhido e c promete3 depois de Prepare2, apenas b aceita2; X continua escolhido, mas a rodada2 não escolhe novamente.

## Múltipla escolha e justificativa dupla

A correta. B é falsa: promessa não apaga accepted. C confunde a primeira fase com aceitações da segunda e omite compatibilidade.

## Aplicação mínima

Exigir maior promessa e último par aceito duráveis antes dos respectivos ACKs, números únicos por proponente e evidência de maioria para aprender. Uma resposta perdida não desfaz uma escolha.

## Checkpoint: explicar

O nó comum transporta informação da escolha anterior; sem preservação e regra de seleção, a existência do nó comum não impede valores diferentes.

## Checkpoint: transferir

Não. Preempções podem impedir uma rodada de obter maioria, mantendo segurança. Progresso exige condições de comunicação e liderança adequadas, além das regras de escolha.

Critério: exigir condições, evidência concreta e justificativa causal; resposta só numérica é parcial. Aceitar desenhos equivalentes que declarem as hipóteses e preservem o contrato. Não aceitar extrapolação deste modelo finito como prova universal ou garantia de produção.
