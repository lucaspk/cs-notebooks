# Gabarito — 14 · Degradação e carga

## Pré-teste

Não: trabalho opcional pode consumir o orçamento do núcleo e derrubar a função principal. A correção do contrato reduzido é condição para degradar.

## Previsão

Opcionais primeiro:0 essenciais,4 opcionais,saldo0. Prioridade:4 essenciais,2 opcionais,saldo0. Só essenciais:4 essenciais,0 opcionais,saldo4. Este último preserva núcleo com folga.

## Comparar cenários

Com orçamento3: opcionais primeiro atende1 opcional e1 essencial; prioridade e só essenciais atendem3 essenciais,0 opcionais. Ainda rejeitam1 essencial. Com opcionais0 todas as políticas atendem min(orçamento,essenciais) sem consumir unidades extras.

## Múltipla escolha e justificativa dupla

B correta. A remove uma condição necessária de segurança e viola o contrato. C não classifica correção/valor e oculta a mudança do cliente.

## Aplicação mínima

Exigir contrato visível de parcialidade/frescor, dados essenciais corretos, custo e admissão; diferenciar sucesso completo/degradado/rejeitado e observar latência. Recomendações podem ser omitidas, autorização não.

## Checkpoint: explicar

Há uma política conservadora que não aproveita o restante para opcionais; o objetivo pode ser manter margem. Contabilizar itens por classe e marcar explicitamente a degradação, em vez de contar todo HTTP200 como contrato completo.

## Checkpoint: transferir

Omissão vira nova entrada e amplifica carga. Definir se e quando repetir, limite de tentativas/orçamento, dispersão e sinalização de rejeição; aplicar admissão também aos retries.

Critério de correção: exigir condição, evidência da agenda e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
