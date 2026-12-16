# Gabarito — Transações distribuídas e 2PC

## Pré-teste

Não. Silêncio é compatível com commit já durável e conhecido por outro participante. YES restringe decisões locais futuras.

## Previsão

Em5: C commit, A commit, B prepared. Em7 continua bloqueado; em8 reenvio conclui ambos commit. Abort unilateral em5 põe B abort contra A commit; recuperação não pode desfazer essa violação.

## Comparar cenários

Antes do log: participantes YES aguardam; na recuperação, sem decisão, C grava abort. Depois do log: commit permanece e deve ser reenviado. Com NO, a decisão é abort; nenhum participante pode commit.

## Múltipla escolha e justificativa dupla

C correta. A pode produzir commit/abort divergentes. B confunde promessa de preparo com decisão e com visibilidade simultânea.

## Aplicação mínima

Exigir YES persistente antes de responder, decisão persistente antes de comunicar e retenção das decisões finais. Isolamento exige controle de concorrência próprio; 2PC não basta.

## Checkpoint: explicar

YES promete capacidade de concluir; log de C fixa resultado; recebimento permite sair de prepared. Atrasos de comunicação permitem conclusões em instantes distintos sem decisões contraditórias.

## Checkpoint: transferir

Não. Nomes de etapas não são evidência. Inspecionar estados/logs e ordem das ações, comportamento após YES, votos NO e recuperação/reenvio sem mudança de decisão final.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
