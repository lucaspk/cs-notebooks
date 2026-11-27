# Gabarito — Bytes, endianness e alinhamento

## Pré-teste

pretest: Não. Endereço identifica localização; conteúdo é a sequência de bytes nessa localização.

## Previsão

predict: Endereços 10..13 contêm 04, 03, 02, 01; desalinhado; padding mínimo 2. O modelo mostra a colocação sem aplicar padding automaticamente.

## Comparação

compare: Ordem muda para 01, 02, 03, 04, mas desalinhamento permanece. Em 12 o alinhamento é satisfeito e padding zero; valor permanece 16909060.

## Transferência

design-transfer: Ler explicitamente big-endian, combinando byte 0 × 2^24+byte 1 × 2^16+byte 2 × 2^8+byte 3, ou API que declare ordem; não reinterpretar pela ordem nativa.

## Checkpoint

checkpoint-explain: Só existe um byte, então não há permutação de bytes. Padding 1 leva a 8.

## Limites

checkpoint-limit: Valor inteiro sem sinal de 32 bits; endereçamento por byte; alinhamento escolhido 1..16. Mostra bytes e padding necessário, sem impor exceção ou penalidade real. Não modela layout de structs, ABI ou memória virtual.

## Múltipla escolha e justificativa dupla

Correta: D.

A: Bits internos de um byte não são revertidos.

B: Aritmética de endereços não muda com a representação.

C: A regra de acesso desalinhado depende da plataforma.

D: Endian define ordem de bytes, alinhamento é divisibilidade independente.

mc-why-yes: relacionar a regra ao cenário com a justificativa da alternativa correta.

mc-why-not: descartar cada alternativa restante com as razões específicas acima.

## Critérios

Completa: resultado, mecanismo e hipótese explícitos, com uma etapa do rastro e distinção entre modelo e hardware. Parcial: resultado correto com explicação incompleta. Revisar: regra incompatível com o contrato, unidades confundidas ou extrapolação para todas as máquinas. Uma previsão inicial incorreta é válida se a comparação explicar a correção.
