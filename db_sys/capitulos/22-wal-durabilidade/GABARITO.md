# Gabarito — WAL e durabilidade

## Pré-teste

Não. Memória volátil pode desaparecer; o protocolo exige persistir o log e o registro de commit antes de reconhecer sucesso. Uma página isolada não prova commit da transferência.

## Previsão

Prefixo2: não reconhecer sucesso; recuperação faz undo e volta100/50. Prefixo3 sem páginas: reconhecer permitido; redo produz70/80. Saldo total150 preservado nos dois resultados atômicos.

## Comparação

Com WAL, páginas cujo LSN excede o prefixo são bloqueadas. Sem WAL podem existir alterações sem registro durável, então o modelo não promete recuperação. Commit3 basta para redo sem forçar páginas.

## Múltipla escolha e justificativa dupla

A correta: COMMIT3 durável inclui prefixo e permite redo. B confunde página de uma alteração com commit conjunto; C ignora perda de memória e a condição de persistência para reconhecimento.

## Aplicação mínima

Responder após flush durável do COMMIT3 e prefixo. Se o cliente não recebeu a resposta, resultado é incerto para ele, não necessariamente abortado. Consultar por identificador idempotente evita nova transferência duplicada.

## Checkpoint: explicar

LSN1 protege a página A, LSN2 a página B. COMMIT3 durável torna T vencedora. Vencedora refaz after-images; perdedora desfaz before-images já persistidas. Ordem evita página sem evidência recuperável.

## Checkpoint: transferir

Verificar semântica de flush/barreiras e cache protegido dentro do domínio de falha prometido. O modelo assume prefixo e páginas sem rasgos; não prova comportamento real de hardware nem protege perda de todo o disco.

Critério geral: resposta completa declara hipótese, usa evidência do cenário e distingue resultado de garantia. Alternativas de projeto são aceitas quando justificam os invariantes e tratam as falhas indicadas.
