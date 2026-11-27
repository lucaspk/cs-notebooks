# Gabarito — Metadados e blocos

## Pré-teste

Não. Hard links podem apontar para o mesmo inode; cópia independente é outro objeto.

## Exemplo trabalhado

O início desalinhado em offset 3 usa um byte do primeiro, quatro do segundo e um do terceiro.

## Previsão

Apenas bloco 2; só dois bytes existem entre offset 8 e EOF 10. Não lê oito bytes além do tamanho lógico.

## Comparação

Em EOF ou quantidade zero não toca bloco. Alocação do arquivo continua três blocos: ler não muda tamanho nem armazenamento reservado neste contrato.

## Transferência

Um processo pode manter o arquivo aberto sem nomes; recursos são liberados após referências necessárias sumirem. Outros casos reais incluem snapshots e arquivos ainda vinculados.

## Checkpoint

Nome resolve para inode; inode descreve objeto; offset posiciona byte no arquivo; bloco lógico agrupa bytes e será mapeado para armazenamento. Cache e layout físico podem intervir.

## Múltipla escolha e justificativa dupla

Correta: D.

- A: unlink não copia conteúdo.
- B: Remover um nome não redefine a posição de leitura de descritores abertos.
- C: Hard link é referência ao mesmo inode, não duplicação do conteúdo.
- D: A contagem cai de dois para um, preservando objeto.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Arquivo denso, sem holes, compressão, indireção ou extents; unidades pequenas didáticas. A contagem de blocos não prevê I/O físico. O simulador não mantém descritores abertos, apenas informa essa condição de liberação.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
