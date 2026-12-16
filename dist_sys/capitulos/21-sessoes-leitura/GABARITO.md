# Gabarito — Garantias de sessão

## Pré-teste

Não. É preciso verificar que o destino contém o contexto requerido da sessão; acesso anterior não certifica estado futuro ou contexto suficiente.

## Previsão

Escrita própria: nenhuma retorna1 e viola RYW; RYW espera; só monotonicidade retorna1 neste cenário sem leitura anterior. Leitura anterior3: RYW retorna1, monotonicidade espera.

## Comparar cenários

A garantia pertinente permite retorno quando disponível≥piso; no líder retorna3. Se o seguidor nunca avança e não há alternativa, a espera pode ser infinita: preservar resposta correta não prova progresso.

## Múltipla escolha e justificativa dupla

B correta. A confunde contextos de leitura e escrita. C permite leituras antigas antes da convergência; não fornece a propriedade de sessão por si só.

## Aplicação mínima

Exigir contexto persistido/transportado, verificação de prefixo e política explícita quando não há destino elegível. Admitir bloqueio/erro em vez de prometer disponibilidade sem hipótese.

## Checkpoint: explicar

RYW usa ACK de2; monotonicidade usa a maior versão já lida. O índice é prefixo nesta cadeia; hora de parede não prova inclusão causal.

## Checkpoint: transferir

Não. É necessário propagar contexto ou fornecer um contrato mais forte no serviço. Identidade de usuário, cookie ou dispositivo não garante transporte correto do token.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
