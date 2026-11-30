# Gabarito — MVCC e snapshots

## Pré-teste

Não: snapshot anterior pode continuar vendo versão antiga; depende da fronteira de visão.

## Previsão

Início2:transação100/100,instrução100/120. Escrita própria mostra150 em ambas, mas conflito exige abort porque commit5 é posterior ao início2. Início6 não tem esse conflito; com horizonte externo6,100 coletável.

## Comparação

Confirmado permite120 para snapshots>=5; ativo/abortado nunca. Somente confirmado após início gera o conflito didático de escrita. Versão100 só coletável se120 confirmado e horizonte efetivo>=5.

## Múltipla escolha e justificativa dupla

A correta. B ignora snapshots posteriores; C ignora versões necessárias a leitores.

## Aplicação mínima

Medir duração/snapshots ativos e volume retido; só coletar quando nenhum consumidor relevante puder precisar da versão. Cancelamento/timeout deve ter política explícita, não apagar versão sob leitor ativo.

## Checkpoint: explicar

Visibilidade externa depende do snapshot/commit; escrita própria é privada; commit ainda pode falhar. MVCC não garante serializabilidade de múltiplos itens por si só.

## Checkpoint: transferir

Verificar snapshot estável por transação e garantias documentadas do SGBD; visão por instrução pode incorporar um commit entre consultas. Delimitar transação e tratar conflitos/retry conforme política.

Critério geral: uma conclusão sem evidência do cenário é parcial; resposta completa distingue regra, estado observado e limite do modelo. Exemplos alternativos são aceitos quando respeitam as hipóteses declaradas.
