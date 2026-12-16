# Gabarito — Invariantes e coordenação

## Pré-teste

Não. O invariante precisa ser preservado pela combinação das operações/estados possíveis; convergência só assegura acordo sobre o resultado.

## Previsão

Local confirma6 e viola; serial confirma3 em A, B pendente isolado/rejeitado conectado; escrow2/3 rejeita A e aceitaB3. Com3/2 aceitaA3 e rejeitaB.

## Comparar cenários

Local e autoridade conectada aceitam1+4=5. Escrow2/3 aceitaA1 e rejeitaB4, total1, apesar de haver capacidade global para o pedido. Redistribuir direitos exigiria protocolo adicional.

## Múltipla escolha e justificativa dupla

A correta. B confunde propriedades algébricas do merge com restrição de negócio. C não é usado e não limita admissões concorrentes.

## Aplicação mínima

Exigir fórmula do invariante, decisão para cada operação e argumento de preservação também sob concorrência. Declarar rejeição/espera sem direitos e não inventar transferência instantânea segura.

## Checkpoint: explicar

Estados com reservaA3≤5 e B3≤5 são válidos isoladamente; união com IDs distintos contém6. IDs não colidem e merge converge, mas teto falha.

## Checkpoint: transferir

Falta demonstrar que admissões concorrentes preservam estoque. Transferir os mesmos direitos sem revogação/consumo seguro pode permitir gasto em duas origens; exige identidade, persistência e protocolo apropriado.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
