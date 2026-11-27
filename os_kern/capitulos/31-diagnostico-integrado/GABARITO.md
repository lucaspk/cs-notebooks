# Gabarito — Diagnóstico integrado

## Pré-teste

Não. São mecanismos distintos; reinício pode até descartar estado e ocultar evidência. Formular hipóteses separadas.

## Exemplo trabalhado

Localização preserva ciclo entre instâncias; durabilidade depende de confirmação do meio persistente, uma condição distinta.

## Previsão

210 unidades, demanda 10 excede teto 8 e recriação recupera 7 da imagem sem volume. Queda também recupera 7 sem persistência 9 confirmada no cenário.

## Comparação

Só volume: recriação 9, energia 7. Só sync: recriação 7 e energia 9, porque queda retém a mesma instância/disco. Ambos:9 nos dois. Nenhuma opção altera CPU ou RAM.

## Transferência

Investigar quota/throttling e I/O/bloqueio para espera; localizar arquivos/mounts e ciclo de recriação para dados. CPU média baixa não elimina quota por período ou I/O; alterações devem preservar evidências.

## Checkpoint

Fonte vira objeto/executável por compilação/linking; loader cria mapeamentos; processo/threads executam sob proteção/escalonamento; MMU e RAM atendem memória; syscalls/driver/I/O alcançam armazenamento; cache e sincronização definem persistência; contêiner/VM acrescentam fronteiras/limites. Declarar hipóteses e distinguir máquina real de simulador.

## Múltipla escolha e justificativa dupla

Correta: B.

- A: Escalonamento não muda ciclo dos arquivos.
- B: Separa estado da instância e permite retenção, sem dispensar durabilidade/backup.
- C: Rótulo não altera mecanismo.
- D: Mais RAM não retém camada removida.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Quatro modelos pequenos justapostos, não diagnóstico automático de incidentes reais. Testes de recriação e energia são separados; cenário de energia retém disco e a mesma instância, inclusive sua camada gravável. Não mede Linux, Docker ou cloud, e não inclui recuperação após perder o dispositivo.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
