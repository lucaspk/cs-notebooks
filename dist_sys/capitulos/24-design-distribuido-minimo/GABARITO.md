# Gabarito — Design distribuído mínimo

## Pré-teste

Não. Réplicas podem concordar sobre reservas excessivas ou efeitos repetidos. É preciso auditar identidades, admissão e histórico, não só igualdade final.

## Previsão

Local/estoque1: efeitos a,b total2, teto viola; antes da cura B não contéma e guarda espera. Após cura retorna−1 e mantém violação. Autoridade: sóa confirma, b pendente; guarda espera antes e retorna0 depois da cura.

## Comparar cenários

Autoridade/estoque2: com dedupe, a tem um efeito; sem, tem dois efeitos distintos, quebrando identidade mesmo com total2≤estoque. Local/estoque1 com dedupe ainda confirma a e b, total2. Sem guarda pode responder sem conter a; saldo igual não prova inclusão do contexto.

## Múltipla escolha e justificativa dupla

C correta. A confunde convergência com invariante de negócio. B atribui rollback ao merge; união apenas conserva registros confirmados.

## Aplicação mínima

Exigir decisão explícita de admissão, identidade estável e armazenamento atômico do resultado, histórico cliente/servidor, leitura contextual e recuperação. Resiliência detalha repetição/entrega; consenso autoridade/failover; operação observabilidade/restore/cloud.

## Checkpoint: explicar

Deduplicação impede novo efeito para o mesmo pedido no escopo persistido; união remove repetição do mesmo ID de efeito; teto exige limite de admissão entre pedidos distintos. Uma não substitui as outras.

## Checkpoint: transferir

Exigir durabilidade e retenção do dedupe, atomicidade efeito/registro, autoridade exclusiva após failover, recuperação de estado e contexto de leitura. Fila/retry/réplica sem esses contratos não provam exactly-once nem ausência de overselling.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
