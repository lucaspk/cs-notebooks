# Gabarito — Journal e recuperação

## Pré-teste

Não. O protocolo exige commit durável após o payload completo.

## Exemplo trabalhado

Reexecução após falhas deve ter o mesmo efeito; incrementar novamente poderia duplicar o resultado.

## Previsão

Após a etapa 1: (7,7); após a etapa 2: (9,9) via replay. Home já é (9,9) após checkpoint completo na etapa 4.

## Comparação

Não. Na etapa 2 ambos home estão antigos; na etapa 3 só o primeiro foi atualizado. Replay em ambos precisa terminar em (9,9), corrigindo inclusive checkpoint parcial. Resultado final igual pode exigir caminhos diferentes.

## Transferência

Não por esse rótulo. Garantias de conteúdo, ordenação e sincronização dependem do modo e do protocolo; o modelo de dados+metadados não deve ser transferido automaticamente.

## Checkpoint

Home pode continuar antigo; se o payload confirmado for sobrescrito antes de chegar a home, a recuperação perderá sua fonte. Reutilização exige checkpoint concluído ou outra retenção segura.

## Múltipla escolha e justificativa dupla

Correta: A.

- A: O marcador só pode anunciar payload completo e durável.
- B: O protocolo exige log e commit antes de depender da atualização dos locais home.
- C: Aceitação em cache volátil não é persistência do payload; commit não pode anunciá-la prematuramente.
- D: Replay idempotente repõe estado, não duplica incremento.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Modelo com payload/commit atômicos e checkpoint em dois blocos; estágio 3 expõe falha entre os blocos e replay confirmado a corrige. Sem checksums, wrap do log ou recuperação de corrupção. WAL/transações de banco ficam em db_sys.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
