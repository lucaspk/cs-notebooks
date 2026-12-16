# Gabarito — Falhas parciais

## Pré-teste

Não prova disponibilidade. A resposta pode ter sido perdida ou atrasada depois do efeito; é necessário consultar evidência da operação. Resposta parcial reconhece incerteza, mas deve distinguir execução e comunicação.

## Previsão

d=9: confirmação em 2 ms, resposta em 11 ms, estoque 0, timeout em D=10. D=11 inclui a chegada no limite e permite confirmação. O deadline não modifica o estoque; apenas a evidência disponível no corte temporal.

## Comparar cenários

Perda do pedido: sem execução, estoque 1. Perda da resposta: execução em 2 ms, estoque 0. Ambos geram timeout. D=30 não ajuda porque não há entrega de resposta em nenhum desses dois modos. Aumentar prazo só ajuda no cenário de atraso finito que passa a caber no prazo.

## Múltipla escolha e justificativa dupla

B correta: ausência de confirmação no prazo não determina efeito. A refutada pela perda da resposta ou atraso após efeito. C refutada pela perda do pedido ou crash antes do efeito. Exigir duas execuções com mesma observação e estados diferentes; não aceitar que timeout prova crash.

## Aplicação mínima

Mensagem possível: “Não foi possível confirmar o resultado; estamos verificando sua reserva.” Usar identidade estável da operação e consulta de estado autoritativa que associe identidade e efeito. Ausência temporária de registro numa réplica atrasada não prova ausência definitiva. Não enviar nova operação indistinguível sem protocolo que controle repetição. Aceitar outros desenhos que explicitem limites e não prometam reconciliação instantânea.

## Checkpoint: explicar

A reserva muda o estoque em 2 ms; conhecimento só chega com a resposta. d=8 e D=10 recebem no limite; d=9 e D=10 deixam estoque 0 e cliente incerto. A visão externa da tabela não é a observação do cliente.

## Checkpoint: transferir

O cliente sabe apenas que não recebeu confirmação; não pode inferir ausência de débito. Exigir identidade estável, histórico/consulta autoritativa e vínculo atômico entre efeito e identidade antes de repetir com segurança. O lab não implementa deduplicação e não prova protocolo de pagamento.
