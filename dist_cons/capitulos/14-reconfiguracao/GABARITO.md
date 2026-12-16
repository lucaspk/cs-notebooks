# Gabarito — Reconfiguração

## Pré-teste

Não. Maiorias de conjuntos diferentes podem ser disjuntas. A transição precisa manter regras compatíveis e ser ordenada pelo log.

## Previsão

abc tem3 antigos e1 novo: recusa. bcd tem2 antigos e2 novos: aceita. A maioria da união não substitui as duas maiorias.

## Comparar cenários

Só antiga aceita abc; só nova aceita cde. Cada conjunto isolado pode ser suficiente depois de uma mudança corretamente concluída, mas não substitui a regra conjunta enquanto ela está em vigor.

## Múltipla escolha e justificativa dupla

A correta. B usa denominador errado e ignora a maioria nova. C confunde pertencimento comum com maioria, pois1/3 é insuficiente.

## Aplicação mínima

Exigir entradas e compromisso definidos, vigência consistente e remoção somente após transição segura. Não aceitar troca local de listas como protocolo. Descrever também recuperação/observação do estado da mudança.

## Checkpoint: explicar

ab é maioria antiga sem c; de é maioria nova sem c. Sobreposição dos conjuntos completos não força interseção entre maiorias arbitrárias de conjuntos diferentes.

## Checkpoint: transferir

A maioria nova pode depender de nós que ainda não conseguem responder adequadamente. Preparar/catch-up antes da promoção reduz indisponibilidade; segurança geométrica não garante capacidade ou progresso.

Critério: exigir condições, evidência concreta e justificativa causal; resposta só numérica é parcial. Aceitar desenhos equivalentes que declarem as hipóteses e preservem o contrato. Não aceitar extrapolação deste modelo finito como prova universal ou garantia de produção.
