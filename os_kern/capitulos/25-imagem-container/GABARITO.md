# Gabarito — Imagem e contêiner

## Pré-teste

Não automaticamente. A escrita é estado da instância, enquanto a imagem permanece a base de criação.

## Exemplo trabalhado

Restart mantém a camada da mesma instância. Recreate descarta a camada antiga e cria uma nova sobre a imagem 7.

## Previsão

Visíveis9,9,7; duas instâncias criadas no total. A imagem continua 7.

## Comparação

Restart termina com o valor escrito 9 ou 12; recreate termina 7 em ambos. Mudar conteúdo da camada não muda o contrato de recriação.

## Transferência

Uploads podem estar apenas na camada gravável descartada ao recriar. Identificar mounts externos, backup e protocolo de persistência antes de mudar o ciclo de execução.

## Checkpoint

Imagem é base; contêiner instância; ambiente configura processo; persistência depende da localização e do protocolo de armazenamento, não de chamar uma variável persistente.

## Múltipla escolha e justificativa dupla

Correta: D.

- A: Instâncias independentes não herdam a camada local automaticamente.
- B: A nova camada começa sem a escrita antiga.
- C: Referência de imagem não atualiza processo já criado por si.
- D: A camada pertence à instância que continua existente.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Uma célula de arquivo, sem whiteouts, múltiplas camadas reais, mounts ou runtime. Recreate usa sempre a mesma imagem, sem política automática de atualização; Docker não é executado no navegador.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
