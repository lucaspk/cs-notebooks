# Gabarito — Design cloud mínimo

## Pré-teste

Não. As fronteiras podem quebrar atomicidade ou perder identidade na restauração. Exigir histórico comum, invariante explícito, estado durável e decisão de autoridade. A integração usa contratos de falhas/históricos de dist_sys, repetição de dist_res, autoridade/fencing de dist_cons e recuperação/custo de dist_ops; não simula uma implementação conjunta dos quatro livros.

## Previsão

Padrão: A aceito, um efeito, estoque0; retry reconhece ID e token antigo é recusado. Sem restoreids, snapshot ainda contém estoque0/pedido A mas não ID: retry reaplica A, dois efeitos e estoque−1. Sondas podem continuar6/6, mas invariant=false e ready=false. Restaurar dados sem identidade rompe o contrato.

## Comparar cenários

Sem coordenação aceita A/B e estoque inicial pós-commit−1. Sem dedup, retry reaplica A. Sem fencing, escritor antigo debita mais uma unidade. Duas réplicas só atendem4/6; orçamento20 não comporta custo25 do padrão. Cópia local reduz custo mas não sobrevive ao evento regional. Cada controle remove uma condição distinta; não compensar violação de segurança com orçamento maior.

## Múltipla escolha e justificativa dupla

A correta: compõe condições de segurança e recuperação e as avalia separadamente de custo/capacidade. B confunde disponibilidade pontual com correção de dados. C ignora estado de identidade e autoridade; promoção não impede escritor antigo nem desfaz efeitos confirmados. Interseção ou réplica existente sozinhas não provam protocolo seguro.

## Aplicação mínima

Exigir um dono para reserva, serialização/limite global ou direitos previamente alocados justificados; atomicidade de ID+efeito e intenção de auditoria; escopo e retenção de IDs; IAM mínimo sem segredo na imagem; domínio de dados e controle independente. Definir coexistência v1/v2 e rollback após escritas, quota/margem para recuperação, SLI completo, metas RPO/RTO, restore em destino isolado com dados/IDs/outbox coerentes, recurso que verifica fencing e reconciliação externa. Custo deve incluir sobreposição, saída, logs e backup reais num orçamento futuro. O simulador cobre só um subconjunto declarado.

## Checkpoint: explicar

As sondas contam respostas da janela, não validam o ledger ou o estoque. Mesmo seis respostas boas podem coexistir com efeito duplicado anterior. Validar invariantes e histórico separadamente, além de estender população/janela para avaliar indisponibilidade do desastre. O objetivo100% aqui é didático e não uma promessa operacional.

## Checkpoint: transferir

Não repetir cegamente. Consultar provedor pelo ID estável, reconciliar estado externo com pedidos/intenções e reconstruir identidade antes de aceitar retry. Snapshot local não desfaz cobrança externa; usar contrato de idempotência/consulta/retomada e compensação conforme estado confirmado. Documentar retenção e falhas de consulta. Se não há autoridade ou evidência suficiente, manter pendência explícita em vez de inventar sucesso ou ausência.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
