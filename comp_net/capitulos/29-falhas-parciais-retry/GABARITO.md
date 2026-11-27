# Gabarito — Falhas parciais: timeout, retry e efeitos repetidos

## Pré-teste (`pretest`)

Não. Pedido pode ter chegado e executado, mas a resposta pode ter sido perdida ou atrasada. O cliente não sabe apenas a partir do timeout.

## Previsão (`predict`)

Sem deduplicação: execuções 10 e 60, dois efeitos, confirmação 70. Com deduplicação/chave op-1: um efeito, segunda execução reutiliza resultado e confirma 70. Chave diferente por tentativa produz dois efeitos mesmo com deduplicação habilitada.

## Comparar (`compare`)

Before com uma tentativa produz zero efeitos, sem confirmação; delayed com uma tentativa ainda executa em 60 após timeout 50, produz um efeito e ignora resposta 70. Com return-down/quatro tentativas há quatro efeitos sem deduplicação, um com chave estável/deduplicação; nenhum confirmado. Backoff 100 espaça envios, mas não muda esses números nem restaura o caminho de respostas.

## Múltipla escolha (`mc-why`, `mc-others`)

D. A confunde prazo local com execução remota; B generaliza falha parcial para indisponibilidade global; C transforma mais tentativas em uma garantia que não fornecem.

## Transferência (`design`)

Orçamento finito, timeout adequado, backoff com jitter em produção e chave estável por operação. Servidor precisa coordenar atomicamente efeito e registro/resultado, reter pelo horizonte de retry e rejeitar reutilização com outro payload. Consulta de estado e reconciliação permitem tratar resultado desconhecido. Falha entre aplicar efeito e gravar chave, se separados, permite duplicação posterior.

## Checkpoint (`checkpoint`)

Pedido perdido pode não executar; resposta perdida pode ocultar execução. Idempotência mantém o efeito pretendido ao repetir a mesma operação; incremento puro não tem essa propriedade. Backoff espaça carga, sem impedir efeito repetido. Sem confirmação, o efeito continua desconhecido.
