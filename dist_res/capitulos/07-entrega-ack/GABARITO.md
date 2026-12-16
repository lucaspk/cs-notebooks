# Gabarito — 07 · Entrega e ACK

## Pré-teste

Não. ACK significa transferência de responsabilidade segundo o protocolo; não certifica atomicidade com efeito externo nem ausência universal de duplicação.

## Previsão

Depois do efeito em modo after:1 efeito com dedupe ou2 sem. Em modo before, falha antes do efeito e ACK recebido:0. Se esse ACK se perde, o broker reentrega, a execução recuperada confirma1 efeito e ACK final.

## Comparar cenários

Sem crash mas ACK perdido também há reentrega. Com dedupe1 efeito, sem2. O consumidor processou, mas o broker não recebeu prova para remover a entrega.

## Múltipla escolha e justificativa dupla

B correta. A pode remover trabalho antes de acontecer. C pressupõe uma integração transacional ausente; o broker só conhece suas mensagens e ACKs.

## Aplicação mínima

Exigir efeito+ID atômicos, ACK após commit, reprocessamento seguro e política explícita de rejeição/quarentena para inválidas. Falha antes do commit permite novo processamento; depois dele exige reconhecer ID. ACK deve confirmar a entrega apropriada.

## Checkpoint: explicar

Zero: ACK antecipado recebido, crash antes do efeito. Dois: efeito confirmado, crash antes do ACK, dedupe desligado, reentrega. O broker decide por ACK recebido, não pelo estado invisível do negócio.

## Checkpoint: transferir

Há uma janela entre efeito externo e marcador local. Para fechá-la, o provedor precisa de identidade/reconciliação ou outro protocolo; inbox local não estende automaticamente sua atomicidade para outro serviço.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos que respeitem o contrato e explicitem os limites. Resultado sem argumento é parcial; extrapolar este modelo para garantia universal não atende ao objetivo.
