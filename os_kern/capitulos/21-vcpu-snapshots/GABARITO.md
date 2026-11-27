# Gabarito — vCPU, memória e snapshots

## Pré-teste

Não. São contextos virtuais escalonados em capacidade física que permanece limitada.

## Exemplo trabalhado

Ele compartilha aquele domínio de falha. Retenção de versão não é independência física.

## Previsão

Razão2, excesso 4 e nenhuma fonte após perder disco sem backup independente.

## Comparação

Backup oferece fonte mesmo perdendo disco; sem perda a origem local continua disponível. Não foi demonstrada consistência da app, completude da cópia nem tempo de restauração.

## Transferência

Localização e domínio de falha do snapshot. Precisa de cópia independente, política de retenção e teste de restauração/consistência, sem confundir rollback local com continuidade após perda.

## Checkpoint

Nominal4vCPUs/12RAM não é demanda simultânea medida. Capacidade física é2 núcleos/8RAM. Política e perfil temporal determinam contenção e falha, não apenas configuração nominal.

## Múltipla escolha e justificativa dupla

Correta: B.

- A: vCPU não altera hardware.
- B: É a relação contada; uso simultâneo importa.
- C: Desempenho depende da carga e custos.
- D: CPU e capacidade de RAM são recursos diferentes.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Razões nominais sem scheduler, ballooning ou I/O. Snapshot é fixado no mesmo disco para construir um contraexemplo; ferramentas podem armazenar cópias em outros domínios. Backup booleando só representa fonte disponível, não garantia automática de restauração.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
