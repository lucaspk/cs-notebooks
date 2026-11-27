# Gabarito — Copy-on-write e publicação

## Pré-teste

Não. É preciso publicar uma raiz ou referência que os torne alcançáveis segundo o protocolo.

## Exemplo trabalhado

A raiz publicada ainda é a antiga e determina a árvore acessível. Novos blocos ainda não são a versão confirmada.

## Previsão

Após2:7 pela raiz antiga; após 3:9 pela nova, assumindo dependências persistidas e troca de raiz atômica.

## Comparação

Mesmo valor novo visível; etapa 4 tenta liberar antigos. Com snapshot retido, esses blocos continuam referidos e não podem ser recuperados como livres.

## Transferência

Snapshot pode reter versão anterior para rollback, mas divide domínio de falha do SSD. Backup independente e restauração verificada são necessários para outro domínio de falha.

## Checkpoint

Journal requer commit durável após payload e pode reaplicar home; CoW publica raiz após nova árvore durável. Ambos precisam ordem e hipóteses de atomicidade; nenhum dispensa backup.

## Múltipla escolha e justificativa dupla

Correta: A.

- A: Dependências duráveis precedem o ponto de publicação.
- B: Raiz poderia apontar para conteúdo inexistente após queda.
- C: Perderia a versão consistente durante preparação.
- D: Perda do disco pode destruir ambas as versões.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Uma raiz atômica e etapas de árvore inteiras, sem concorrência, checksums, árvores reais nem accounting de snapshots. A limpeza final pressupõe nenhuma referência antiga extra. Não representa todos os contratos de um FS CoW específico.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
