# Gabarito — Health checks

## Pré-teste

Não. Reinício não recupera uma dependência remota e pode aumentar pressão, perder caches e prolongar inicialização. É preciso distinguir aptidão para tráfego de saúde local.

## Previsão

Startup libera t4; banco torna readiness falsa em t5–t8; zero reinícios. Sem startup, falhas de liveness t0,t1,t2 geram reinício em t2 e depois t5,t8,t11,t14: cinco reinícios, nenhum início completo.

## Comparar cenários

Com startup e banco em liveness: falhas t5,t6,t7 causam reinício em t7. Com liveness independente e travamento: readiness cai t10, falhas t10,t11,t12 causam reinício t12. A condição de travamento persiste na agenda; não afirmar recuperação garantida após reiniciar.

## Múltipla escolha e justificativa dupla

A correta: cada probe responde a uma decisão diferente. B atribui reinício a readiness, que trata aptidão para tráfego. C acopla ciclo de vida local a uma falha que reinício não resolve e amplia impacto.

## Aplicação mínima

Exigir startup com margem de inicialização, readiness baseada no contrato do serviço e liveness local com causa recuperável. Justificar intervalos/limiares e observar retirada real, conexões e tempo de término. Não transformar as constantes da agenda em configuração universal.

## Checkpoint: explicar

Sucesso quebra uma sequência e zera o contador. Somar falhas históricas reiniciaria processos mesmo entre sucessos saudáveis. A política exige evidência contínua segundo intervalo e limiar, com custo de atraso e falsos positivos.

## Checkpoint: transferir

Não necessariamente. Se cache satisfaz correção/frescura e dados necessários, a API pode continuar pronta no modo degradado até expirar o contrato. Readiness deve refletir a capacidade prometida, não uma lista cega de dependências; monitorar frescura e informar degradação.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar as hipóteses e preservar o contrato. Não aceitar extrapolação de uma agenda finita como garantia de produção.
