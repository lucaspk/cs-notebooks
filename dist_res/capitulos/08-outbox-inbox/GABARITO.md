# Gabarito — 08 · Outbox e inbox

## Pré-teste

Não. Há uma janela de falha entre o commit do banco e a chamada ao broker; a segunda ação pode nunca ocorrer.

## Previsão

Outbox após publicação:2 publicações/2 entregas; inbox ligada1 efeito, desligada2. Falha do consumidor adiciona uma reentrega:3 entregas, ainda1 com inbox,3 sem.

## Comparar cenários

Após commit, direto publica0 e não recupera automaticamente. Outbox retomada publica1; sem retomada mantém intenção pendente e publica0. Antes do commit: nenhum pedido, intenção, publicação ou efeito em ambos.

## Múltipla escolha e justificativa dupla

C correta. A contradiz a janela publicação→marca. B inventa transação remota; a outbox só integra negócio e intenção no produtor.

## Aplicação mínima

Exigir ID estável do evento, pedido+outbox no mesmo commit, marca somente depois de confirmação de publicação e inbox+efeito no consumidor. Monitorar idade/quantidade pendente e falhas de relay; progresso depende de retomada e capacidade.

## Checkpoint: explicar

Antes: marca durável → crash → publicação ausente, sem pendência para retomar. Depois: broker aceitou → crash antes da marca → relay repete. A segunda janela exige consumidor idempotente.

## Checkpoint: transferir

Evento deve manter o mesmo ID e a inbox/efeito precisam estar consistentes após restore. Se o ID mudar ou inbox antiga se perder enquanto efeito permanece, replay pode gerar efeitos novos. Retenção deve cobrir o horizonte operacional.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos que respeitem o contrato e explicitem os limites. Resultado sem argumento é parcial; extrapolar este modelo para garantia universal não atende ao objetivo.
