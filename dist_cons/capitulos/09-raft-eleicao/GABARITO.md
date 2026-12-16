# Gabarito — Raft: eleição

## Pré-teste

Precisa de maioria de votos válidos da configuração e log suficientemente atualizado. Timeout só inicia suspeita e candidatura; não concede autoridade.

## Previsão

Termo5 permite limpar votoA do termo4: A concede e B tem2. Termo4 mantém votoA e deixa B com1 quando só A é alcançado.

## Comparar cenários

(1,5) e (2,2) são recusados por atualização insuficiente; (3,1) passa porque termo3 do log vence termo2. Com alcance0 resta apenas auto-voto, sem maioria.

## Múltipla escolha e justificativa dupla

A correta. B ignora a prioridade do termo da entrada. C confunde termo eleitoral com conteúdo do log; candidato de termo maior ainda pode perder votos por log antigo.

## Aplicação mínima

Exigir atualizar/persistir currentTerm e votedFor, testar voto disponível e freshness, persistir concessão antes do ACK. Aceitar pseudocódigo equivalente que mantenha a mesma ordem causal.

## Checkpoint: explicar

Termo novo é uma eleição diferente, na qual um novo voto é permitido. Esquecer votedFor no mesmo termo pode conceder a dois candidatos e quebrar unicidade da liderança por termo.

## Checkpoint: transferir

Timers diferentes reduzem colisões e permitem uma candidatura alcançar maioria sob comunicação adequada. Um teste bem-sucedido não prova término universal nem autoriza votos duplicados.

Critério: exigir condições, evidência concreta e justificativa causal; resposta só numérica é parcial. Aceitar desenhos equivalentes que declarem as hipóteses e preservem o contrato. Não aceitar extrapolação deste modelo finito como prova universal ou garantia de produção.
