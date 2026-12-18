# Gabarito — Kubernetes: rede

## Pré-teste

Não. Resolução devolve um endereço conforme configuração DNS; saúde, backends, conectividade e protocolo precisam de evidência adicional.

## Previsão

P1 em10.0.0.11:8080, via ClusterIP10.96.0.10:80. Com selector estque o nome ainda resolve, porém nenhum pod corresponde e o primeiro bloqueio é ausência de backend pronto.

## Comparar cenários

P1 não pronto deixa zero endpoints utilizáveis, pois P2 já não estava pronto. Política negada bloqueia fluxo mesmo com P1 pronto. Target9090 com fluxo permitido alcança configuração sem listener; são causas distintas com resolução funcionando.

## Múltipla escolha e justificativa dupla

A correta: verifica a sequência por evidências. B infere saúde e conectividade de uma resposta DNS que não as certifica. C confunde regra de encaminhamento com configuração do processo; declarar uma porta não abre socket.

## Aplicação mínima

Exigir porta do cliente/Service e porta de escuta distintas e coerentes, rótulos corretos, prontidão e aplicação da política. Diagnóstico deve localizar etapa e testar hipóteses sem afirmar que um sintoma prova causa única. Acesso externo exige caminho, endpoint/publicação, autorização e proteção de transporte próprios.

## Checkpoint: explicar

Nome/Service oferecem um ponto estável lógico; a lista de backends pode mudar com substituição. Sem atualizar prontidão/endereços ou com regra de porta incorreta, estabilidade do nome não garante entrega. IP efêmero fixado pelo cliente contorna essa abstração e envelhece.

## Checkpoint: transferir

ClusterIP é acesso interno neste cenário. Investigar publicação/roteamento externo, resolução adequada, gateway/Ingress ou outro mecanismo de exposição, políticas e TLS/autorização. Não tornar público apenas para contornar uma falha desconhecida; separar contrato interno do acesso de usuário.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar hipóteses e preservar o contrato. Não extrapolar uma agenda finita para garantia ou configuração de produção.
