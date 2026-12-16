# Gabarito — 12 · Bulkheads

## Pré-teste

Sim: quando compartilham conexões/threads/slots, uma dependência lenta pode reter todos e bloquear trabalho saudável.

## Previsão

Compartilhado:4 A admitidas,2 B rejeitadas,0 no prazo. Isolado:2 A e2 B admitidas,2 A rejeitadas,2 B no prazo. Quatro admissões em ambos ocultam quem foi servido e sua latência.

## Comparar cenários

Com A1, compartilhado admite4 A no prazo mas nenhuma B porque a admissão inteira precede conclusões. Isolado entrega2 A+2 B. C6 compartilhado admite todas e B passa neste lote; uma rajada maior de A voltaria a monopolizar.

## Múltipla escolha e justificativa dupla

C correta. A é falsa: os pools dividem os mesmos C slots. B é falsa: neste contrato não há cancelamento da execução; desistência não libera automaticamente o slot.

## Aplicação mínima

Exigir soma de reservas compatível com limite global, rejeição/espera finita, observação de ocupação/latência e garantias de cancelamento. Reservas para dependências não isolam automaticamente banco e memória.

## Checkpoint: explicar

Com A6/prazo4, nenhum slot de A retorna resposta no prazo; reservar2 para B permite duas conclusões rápidas. Volume admitido não captura prioridade nem prazo.

## Checkpoint: transferir

Banco continua domínio compartilhado: separar limites/conexões/admissão por classe onde fizer sentido, analisar locks/CPU/IO e contabilizar limite global. Não prometer isolamento completo apenas dividindo threads.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
