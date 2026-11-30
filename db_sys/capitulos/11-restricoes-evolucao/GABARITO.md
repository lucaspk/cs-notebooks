# Gabarito — Restrições e evolução de esquema

## Pré-teste

Não: proteção só vale nas novas escritas; precisa avaliar o legado.

## Previsão

Etapa1 ainda NULL2 e duplicados1/3;2 remove NULL, mantém duplicação;3 conjunto compatível, ainda não validado globalmente;4 ativa. Direta falha e, sem proteção, admite também NULL4.

## Comparação

Etapa0 admite NULL4;1 rejeita. Sem duplicação, etapa2 já torna o conjunto compatível, mas validação global só4. Sem tentativa concorrente, some id4 mas o legado continua exigindo tratamento.

## Múltipla escolha e justificativa dupla

A correta. B inventa remoção automática de legado. C confunde política de entrada com prova de dados existentes.

## Aplicação mínima

Plano deve tratar dados existentes, escritores/versões antigas e validação ao fim; não inventar preço para passar em teste. Fonte de correção e política de rejeição explícitas.

## Checkpoint: explicar

Backfill altera dados; validação verifica regra sobre o conjunto. Sem proteção, escritores podem reintroduzir violações.

## Checkpoint: transferir

Proteger todos os caminhos de escrita antes e durante reparo; acompanhar violações, validar sob mecanismo que feche corridas e só então encerrar transição. Não basta contar erros uma vez.

Critério geral: uma conclusão sem evidência do cenário é parcial; resposta completa distingue regra, estado observado e limite do modelo. Exemplos alternativos são aceitos quando respeitam as hipóteses declaradas.
