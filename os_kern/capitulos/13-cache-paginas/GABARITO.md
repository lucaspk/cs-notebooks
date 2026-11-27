# Gabarito — Cache de páginas do SO

## Pré-teste

Não. São níveis e unidades distintos; o dado pode estar na RAM e ainda faltar em caches de hardware.

## Exemplo trabalhado

A sobrescrita integral já colocou o conteúdo novo na página em RAM; ela está suja, mas disponível para leitura.

## Previsão

Uma leitura lógica, uma escrita lógica e nenhuma página suja após F1.

## Comparação

Sem F1 há uma leitura, zero escritas e página 1 suja. Trocar dispositivo altera só custo fictício, sem mudar política e contadores lógicos.

## Transferência

Escrita em buffer/cache com writeback posterior. Retorno rápido não demonstra durabilidade; é necessário conhecer sincronização e contrato do dispositivo.

## Checkpoint

R2,R2: primeira falta carrega; segunda usa RAM sem expulsão entre elas. A dedução depende da capacidade sem limite do modelo.

## Múltipla escolha e justificativa dupla

Correta: B.

- A: Conteúdo pode ser lido em RAM.
- B: A sujeira é estado de sincronização com backing.
- C: Cache de CPU é outro nível.
- D: Validade e sujeira são propriedades distintas.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Até 32 operações em páginas 0–31, cache sem capacidade máxima, sem expulsão ou concorrência. Custos 10/1 são fictícios, não benchmarks de HDD/SSD. F não modela flush de cache volátil nem sincronização de diretório.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
