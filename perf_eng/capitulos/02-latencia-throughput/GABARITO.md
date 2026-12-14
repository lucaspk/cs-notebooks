# Gabarito — Latência e throughput

## Pré-teste

Faltam concorrência, espera, fronteira, janela e sucesso. Dez por segundo seria uma sequência sem pausas, uma operação por vez, com100 ms por conclusão.

## Previsão

Um servidor em T400: quatro conclusões100/200/300/400, média250 ms,10 req/s. Dois: oito, média250 ms,20 req/s. Dois erros: seis sucessos,15 req/s úteis; média de todas as concluídas permanece250 ms.

## Comparação

T50: nenhuma conclusão, vazão0 e média indefinida. T200: quatro, média150; T400: oito, média250; ambas20 req/s. A população muda; não confundir censura de pendentes com aceleração.

## Múltipla escolha e justificativa dupla

A correta. B omite espera desde a chegada. C trata falhas como trabalho útil; seis/0,4=15.

## Aplicação mínima

Separar sucesso, erro e pendentes; contar total/útil na mesma janela e declarar fronteiras. Comparar resultados equivalentes e latências por resultado, sem ocultar falhas rápidas.

## Checkpoint: explicar

Mais servidores sobrepõem serviços e reduzem fila; o serviço individual fica100 ms. Recíproco só para uma sequência ocupada sem sobreposição e sem tempo adicional, sob fronteiras compatíveis.

## Checkpoint: transferir

Exigir correção, taxa de erro, contagens e distribuição de latências por resultado; não aceitar média menor produzida por falha rápida.

Critério geral: exigir unidades, fronteira e população consistentes. Propostas alternativas são válidas quando justificam hipóteses e demonstram os cálculos; não inferir capacidade ou causalidade real a partir da fórmula.
