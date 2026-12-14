# Gabarito — Lei de Little

## Pré-teste

Não: conferir fronteira, unidades, população e requisições cruzando as bordas.

## Previsão

T75:área125,N̄5/3,X5/75,R25,produto5/3. T40:área65,N̄1,625,X2/40,R17,5,produto0,875. R3 contribui20 ms e R4 contribui10;30/40=0,75 de diferença.

## Comparação

T10:área10,N̄1,X0,R indefinida. T40 difere por pendências. T100:área125,N̄1,25,X0,05 req/ms,R25,produto1,25. A área não muda após drenar; N̄ e X dividem pelo mesmo T.

## Múltipla escolha e justificativa dupla

A correta. B restringe sem fundamento e omite população de fila. C mistura unidades e gera fator1000 incorreto; converter não corrige populações diferentes.

## Aplicação mínima

Guardar fronteiras, unidades, entradas/saídas, identidade de população, integral de presença e tempos completos/parciais nas bordas. Usar lote completo ou justificar estabilidade/correção da janela.

## Checkpoint: explicar

Permanência entre chegada e saída inclui espera e serviço. req/s×s resulta em requisições médias; não é tempo nem porcentagem.

## Checkpoint: transferir

Unificar população e fronteira ou calcular relações separadas para subpopulações com contagem e permanência próprias; não aplicar a identidade a denominadores incompatíveis.

Critério geral: exigir unidades, fronteira e população consistentes. Propostas alternativas são válidas quando justificam hipóteses e demonstram os cálculos; não inferir capacidade ou causalidade real a partir da fórmula.
