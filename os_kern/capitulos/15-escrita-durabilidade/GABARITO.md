# Gabarito — Escrita e durabilidade

## Pré-teste

Não. É preciso saber o que foi confirmado: buffer, dispositivo, meio persistente e metadados necessários.

## Exemplo trabalhado

O novo valor está só em cache volátil do dispositivo, perdido no modelo de queda; o meio persistente ainda contém 7.

## Previsão

7,7,7,9, respectivamente. Ler 9 em memória nas etapas intermediárias não altera essa conclusão.

## Comparação

A passagem de 2 para 3 confirma persistência; 0→1 muda visibilidade, e 1→2 localização volátil, mas não recuperação após energia.

## Transferência

Nome e diretório são metadados adicionais com protocolo próprio de sincronização e ordenação; o laboratório cobre só uma unidade de dados. É preciso declarar garantias do FS/dispositivo.

## Checkpoint

Na falha do processo o kernel pode continuar com seu buffer e concluir writeback; queda de energia perde níveis voláteis do modelo. Diferentes falhas exigem hipóteses diferentes.

## Múltipla escolha e justificativa dupla

Correta: D.

- A: Aceitação em RAM é volátil.
- B: Visibilidade não é persistência.
- C: O cache modelado perde conteúdo.
- D: É a fronteira explicitamente assumida, com dispositivo honesto.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Uma unidade de escrita atômica, dispositivo que respeita flush, sem corrupção, reordenação após barreira ou metadados de diretório. Uma confirmação de FS real exige contrato e documentação específicos; o navegador não grava dados nesse protocolo.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
