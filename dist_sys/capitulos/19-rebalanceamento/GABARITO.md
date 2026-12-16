# Gabarito — Rebalanceamento e migração

## Pré-teste

Não se há escrita posterior ao snapshot: é necessário delta ou outra forma de garantir estado atual e transição segura.

## Previsão

Tudo ligado:2, última confirmada2. Sem delta:1, última2. Delta sem fencing e tentativa:2 em B, mas última confirmação3 em A; estado diverge.

## Comparar cenários

Etapa4 sem fencing: rota antiga3, atual2. Etapa5: antiga sem dado, atual2, última confirmação3 perdida. Com fencing, rota antiga redireciona e continua2 após limpeza. Sem catch-up ela redireciona a valor1, ainda incorreto.

## Múltipla escolha e justificativa dupla

A correta. B não revoga mapa/autoridade em clientes já pausados. C não captura escritas posteriores nem impede novas escritas em A.

## Aplicação mínima

Exigir quem aceita escrita em cada etapa, ordem das barreiras, dado até última confirmação, destino da rota antiga e recuperação. Admitir pausa/bloqueio explícito em vez de prometer disponibilidade não modelada.

## Checkpoint: explicar

Delta preserva v2 já confirmada; fencing impede A de criar nova história divergente depois da troca. Um não substitui o outro.

## Checkpoint: transferir

O worker pode conservar conexão/credencial/mapa antigo. O recurso precisa validar autoridade vigente; a forma de distribuir essa autoridade requer protocolo adicional e hipóteses próprias.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
