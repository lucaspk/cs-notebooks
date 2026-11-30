# Gabarito — Páginas e organização física

## Pré-teste

Normalmente transfere-se uma unidade maior, como página; não inferir I/O só do ID.

## Previsão

Payload116+slot4 dá120;960/120=8 por página, ceil(100/8)=13 páginas. ID80 fica na10. Espalhado usa100 páginas, ID80 na80.

## Comparação

Base: scan6/direct1; cache3 reduz scan frias para3 e direct continua1. Ausente: scan percorre todas7; diretório ideal custa0 páginas de dados, mas trabalho do diretório foi omitido.

## Múltipla escolha e justificativa dupla

A correta. B desconsidera cabeçalho; C confunde bytes úteis com quantidade de registros.

## Aplicação mínima

Página512: floor448/64=7, ceil100/7=15;1024:15 por página,7 páginas. Variabilidade, overflow, compressão ou fragmentação mudariam a conta.

## Checkpoint: explicar

Cache reduz leituras frias, não páginas logicamente visitadas. Ausente custa todas as páginas na varredura; só o diretório ideal dá ausência sem tocar dados.

## Checkpoint: transferir

Pedir layout/localidade, tamanhos, método e cache: registros na mesma página podem compartilhar a mesma leitura fria.

Critério geral: uma conclusão sem evidência do cenário é parcial; resposta completa distingue regra, estado observado e limite do modelo. Exemplos alternativos são aceitos quando respeitam as hipóteses declaradas.
