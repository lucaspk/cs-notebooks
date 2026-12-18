# Gabarito — Deploy e rollback

## Pré-teste

Não. Binário, esquema e efeitos persistentes têm ciclos distintos. Compatibilidade precisa ser planejada antes do deploy; restore ou correção pode exigir ações próprias.

## Previsão

Escrita só nova confirma Bia, mantém legado Ana e v1 lê dado antigo sem erro. Escrita dupla com esquema expandido deixa ambos Bia e permite retorno de leitura neste cenário.

## Comparar cenários

Misto/new-only: v1 Ana, v2 Bia, divergência. Contract/dual: transação inteira recusada, novo permanece Ana e v1 indisponível. Contract/new: Bia confirmada no novo, v2 lê Bia e v1 não tem coluna. Não confundir erro de escrita com dados novos perdidos.

## Múltipla escolha e justificativa dupla

A correta: mantém compatibilidade enquanto há leitores e possibilidade de retorno. B supõe que binário recrie automaticamente esquema e valores removidos. C mede processo vivo em vez de correção observável dos dados.

## Aplicação mínima

Exigir expand antes da nova escrita, backfill validado, atualização coerente durante coexistência e prova de que consumidores antigos desapareceram. Remoção só após janela de retorno acordada. Transformação destrutiva exige cópia/restauração ou migração corretiva testada, com limites de perda e tempo declarados.

## Checkpoint: explicar

Atomicidade evita metade de uma atualização, não preserva a informação descartada por uma transformação muitos-para-um. Reversibilidade exige representação suficiente, compatibilidade e plano de recuperação.

## Checkpoint: transferir

Consultar identidade estável, decisão persistente e resultado no destino; distinguir não executado de ACK perdido e deduplicar repetição. Reverter binário não estorna pagamento nem autoriza reenviar com novo ID; pode ser necessária compensação de negócio.

Critério transversal: exigir condições, evidência concreta e relação causal. Resposta só numérica é parcial. Aceitar desenho equivalente se declarar as hipóteses e preservar o contrato. Não aceitar extrapolação de uma agenda finita como garantia de produção.
