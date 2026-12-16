# Gabarito — CAP e partições

## Pré-teste

Não. Erro imediato não completa a leitura do registrador com seu valor. A trata a operação especificada em nó ativo, não apenas tráfego HTTP.

## Previsão

Permanente: local0 completa e violaC; espera nunca completa; erro recusa. Temporária: espera pendente em5, retorna1 em6; local já respondeu0 em2 e mantém violação mesmo com estadoB=1 em6; erro continua recusado.

## Comparar cenários

Depois da cura, espera completa corretamente; resposta local antiga é imutável no histórico. Sem partição, todos retornam1. Um único traço compatível não prova algoritmo para execuções arbitrárias.

## Múltipla escolha e justificativa dupla

B correta. A confunde histórico com igualdade futura. C inventa prazo físico; disponibilidade CAP exige terminação eventual, não deadline de dois segundos.

## Aplicação mínima

Exigir especificação por operação, custo de dado antigo e comportamento durante isolamento. Não aceitar erro como sucesso de leitura nem espera ilimitada como garantia de disponibilidade.

## Checkpoint: explicar

C linearizabilidade; A conclusão eventual da operação em nó não falho; P comunicação pode falhar/separar grupos. SLO usa prazo e população/janela; é critério operacional diferente.

## Checkpoint: transferir

Health-check verifica outra operação. A leitura bloqueada para sempre falha em A. Espera finita pode quebrar SLO sem quebrar terminação eventual; em rede assíncrona não se deduz progresso futuro só do tempo decorrido.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
