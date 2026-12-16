# Gabarito — Mensagens e canais

## Pré-teste

Não. É necessário um contrato para cada propriedade; envio não implica entrega única ou ordenada.

## Previsão

Com duplicação: quatro entregas, três IDs. Perdendo B: A e C são entregues, dois IDs e dois efeitos; a cópia de B também desaparece.

## Comparar cenários

Sem FIFO: B,C,A. Com FIFO sem cópia: A@8,B@9,C@10. Com cópia: A@8,B@9,B@10,C@11. Perder A não bloqueia B/C neste contrato; FIFO não promete entrega.

## Múltipla escolha e justificativa dupla

C correta: cópia é a mesma identidade. A falsa porque FIFO só restringe ordem; B falsa porque uma identidade pode aparecer em várias entregas.

## Aplicação mínima

Exigir identidade estável e vínculo atômico/durável entre registro de processamento e efeito. Set local serve apenas à contagem nesta execução, não a uma garantia de recuperação.

## Checkpoint: explicar

Usar perda para entrega, atraso para ordem e cópia para multiplicidade; mostrar que uma restrição não estabelece as demais.

## Checkpoint: transferir

A mensagem pode ser reaplicada após reentrega, na mesma ordem. É preciso tratar identidade, persistência e atomicidade; aprofundamento em resiliência.

Critério: exigir relação entre evidência, regra e hipótese. Aceitar desenhos alternativos justificados; resposta parcial nomeia o resultado mas precisa explicar a condição que o sustenta.
