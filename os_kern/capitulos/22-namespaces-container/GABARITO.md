# Gabarito — Namespaces e contêiner

## Pré-teste

Não. O identificador precisa ser interpretado na visão/namespace. A e B podem ter PID1 para processos distintos.

## Exemplo trabalhado

O processo possui identificação no namespace ancestral e no namespace filho. Muda a visão do recurso, não o processo nem o kernel.

## Previsão

A:[1,2]; host:[101,102,201]. B pertence a namespace irmão e não aparece na lista A isolada.

## Comparação

Ambos veem a lista do host; não há quota de CPU neste mecanismo. Recursos exigem cgroups/política distinta.

## Transferência

Identificar a visão PID e o mapeamento entre namespaces; um número do host pode não existir na visão local. Não concluir que processo morreu só por busca na lista errada.

## Checkpoint

Cada namespace representa recurso diferente. Mudar visão de processos não define mounts ou interfaces; o runtime combina mecanismos para um ambiente, mas são controles independentes.

## Múltipla escolha e justificativa dupla

Correta: D.

- A: Autorizações continuam sendo verificadas.
- B: Cgroup/controladores tratam recursos.
- C: Namespaces são mecanismos do kernel compartilhado.
- D: Distingue isolamento de nomes, permissão e recursos.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Somente uma árvore PID simplificada host→irmãos, sem hierarquias profundas, APIs/proc reais ou checagens de sinal. Campo compartilhado usa visão host diretamente. Nenhum namespace real é criado.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
