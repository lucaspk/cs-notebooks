# Gabarito — 03 · Retries e backoff

## Pré-teste

Não. Repetição pode ampliar sobrecarga e duplicar efeitos. É preciso distinguir erros elegíveis, limites e segurança da operação.

## Previsão

Com D12, exponencial usa3 e termina9; fixo usa4 e termina11. Com D8: exponencial executa[0,2],[3,5], não inicia[7,9]; fixo também executa[6,8] mas esta começa antes de7 e falha. Nenhum sucede.

## Comparar cenários

Recuperação3: ambos sucedem na segunda[3,5]. Recuperação6: fixo sucede[6,8], exponencial[7,9]; a espera maior reduz frequência, mas pode atrasar descoberta da recuperação.

## Múltipla escolha e justificativa dupla

A correta. B ainda permite repetição ilimitada. C ignora a natureza permanente de parâmetros inválidos; a passagem de tempo não corrige o pedido.

## Aplicação mínima

Exigir teto/prioridade/deadline, classificação de erros e dono único. Consulta pode ser repetível; criação requer identidade e recuperação do resultado. Após prazo, declarar erro ou resultado desconhecido conforme evidência, sem afirmar ausência de efeito por timeout.

## Checkpoint: explicar

Somar duas chamadas de2 e esperas1+2 até início7; última chamada2 termina9. Falha transitória sem efeito é premissa deste lab; timeout real pode ocultar efeito e exige consulta/deduplicação.

## Checkpoint: transferir

Três por camada podem chegar a9 chamadas na base para uma solicitação. Instrumentar tentativas por ID, escolher camada que conhece o contexto e ajustar o orçamento compartilhado; manter retries limitados onde houver evidência de utilidade.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos que respeitem o contrato e explicitem os limites. Resultado sem argumento é parcial; extrapolar este modelo para garantia universal não atende ao objetivo.
