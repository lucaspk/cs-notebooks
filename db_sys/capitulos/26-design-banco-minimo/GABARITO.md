# Gabarito — Design de um banco mínimo

## Pré-teste

Não. Identidade/referência não protegem automaticamente a regra agregada de estoque. Exigir guarda+decremento+reserva atômicos e identificador idempotente único; índice melhora acesso, não substitui essas garantias.

## Previsão

Estoque1 sem atomicidade: duas reservas, restante0 e conservação falsa. Com atomicidade: uma reserva e uma rejeição, conservação verdadeira. Estoque3/atomicidade/retry: sem unicidade três reservas/restante0, efeito R1 duplicado; com unicidade duas/restante1.

## Comparação

Índice divide sondagens por2 neste catálogo, sem mudar pedidos/estoque. Quantidade2 com estoque1 rejeita ambos legitimamente. Não confundir resultado sem erro em um cenário insuficiente com prova de protocolo correto.

## Múltipla escolha e justificativa dupla

A correta: cada mecanismo tem responsabilidade distinta. B confunde estrutura de acesso com fronteira transacional; C generaliza uma ausência de efeito por insuficiência de estoque, sem testar retry em cenário com capacidade.

## Aplicação mínima

PKs e FK, quantidade positiva, UNIQUE pedido e índice de produto; transação verifica pedido existente, faz decremento condicional se suficiente e insere reserva; qualquer falha desfaz tudo. Em disputa por UNIQUE, abortar tentativa e consultar resultado canônico. Responder após commit durável, repetir por ID com mesmo payload. Arquivar logs/backup conforme RPO/RTO; índice(pedido) atende retry e índice(produto) atende lookup, sem prometer plano real.

## Checkpoint: explicar

PK identifica reserva/produto; FK exige produto existente; UNIQUE pedido deduplica; operação transacional protege saldo/reserva; WAL/commit protege recuperação local. No erro inicial:2+0 !=1. Índice só muda sondagens, não conservação.

## Checkpoint: transferir

Cancelamento idempotente transaciona estado da inscrição e incremento de vaga uma só vez. Vincular pedido ao payload e rejeitar reutilização incompatível. Recuperação deve preservar resultado confirmado; verificar por ID após resposta perdida. Não implementar cancelamento só com incremento cego.

Critério geral: resposta completa declara hipótese, usa evidência do cenário e distingue resultado de garantia. Alternativas de projeto são aceitas quando justificam os invariantes e tratam as falhas indicadas.
