# Gabarito — 03 · Eleição de líder

## Pré-teste

Não. Mudar unilateralmente o eleitorado permite maiorias de conjuntos diferentes e invalida o argumento de interseção. Reconfiguração precisa de protocolo próprio.

## Previsão

Maioria fixa: a não vence com2; c vence com3. Local: a vence com2 e c vence com3, limiar2 para cada grupo consultado. Nenhum voto duplo é necessário: os eleitorados são disjuntos.

## Comparar cenários

Sem partição e com voto durável, a vence3 e c recebe só d,e:2. Com reinício e voto perdido, c concede de novo e c também vence3. Sem reinício a memória conserva o voto neste prefixo, mesmo sem persistência, e só a vence.

## Múltipla escolha e justificativa dupla

C correta para as duas candidaturas do mesmo mandato. A não implementa regra para que todos reconheçam o mesmo resultado. B permite dois grupos disjuntos se declararem maioria ao trocar a configuração unilateralmente.

## Aplicação mínima

Exigir quorum fixo, registro antes de responder, falta de maioria sem declarar vitória, observação de mandatos novos e restrição do recurso. Eleição mínima não cobre logs, commit, reconfiguração ou autenticação.

## Checkpoint: explicar

A interseção é c. Se c mantém o voto em a, não concede a c e a segunda candidatura fica com2. Se perde o voto após crash, concede e produz3 para ambos; a álgebra permanece, a disciplina de voto foi violada.

## Checkpoint: transferir

Não. Líderes de mandatos distintos podem continuar executando localmente; o destino precisa recusar autoridade velha com mandato/fencing adequado. Segurança eleitoral de um mandato não é revogação universal de efeitos externos.

Critério de correção: exigir condição, evidência do histórico e justificativa causal. Aceitar outros desenhos com contrato e hipóteses explícitos. Resultado sem argumento é parcial; extrapolar o modelo para garantia universal não atende ao objetivo.
