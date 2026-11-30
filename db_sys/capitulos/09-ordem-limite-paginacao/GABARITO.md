# Gabarito — Ordem, limite e paginação

## Pré-teste
Não. OFFSET pula posições no resultado atual, que pode ter se deslocado. Não registra a identidade da última linha lida.

## Previsão
Excluir1 deixa2,3,4,5. OFFSET2 retorna4,5 e pula3; cursor composto depois de(20,2) retorna3,4. Sem mudança e cursor só score, página1 1,2; score>20 retorna4,5 e pula3 empatado.

## Comparação
Tamanho2/total: sem mudança ambos2ªpágina3,4; inserção: offset2,3 repetindo2, cursor3,4; exclusão: offset4,5 pulando3, cursor3,4. Só score com empate padrão: cursor salta ID3; com empate invertido, página1 1,3 e cursor salta2. Ordem total independe do controle de empate. Determinismo ordena cada versão mas não impede mudanças de posição entre versões.

## Múltipla escolha
A correta. B confunde quantidade lida com fronteira estável da nova versão: ID2 mudou de posição. C ignora ID3 ainda não lido com mesmo score. Exigir os IDs e condição composta.

## Aplicação
ORDER BY criado_em,id e cursor com os dois valores. Condição depois de instante ou mesmo instante com ID maior. ID é desempate único. Declarar que eventos inseridos antes da fronteira não serão recuperados nesta continuação, ou oferecer snapshot/versão de consulta para outra garantia.

## Checkpoint
OFFSET é posição; cursor compara valores com fronteira capturada. Ordem/cursor com o mesmo desempate evita pular empates. Não é snapshot: inserções anteriores não aparecem retroativamente, e chaves mutáveis podem atravessar a fronteira.

## Transferência
Item já visto que sobe além da fronteira pode reaparecer; item não visto que cai para antes dela pode ser omitido. Usar chave de ordenação imutável quando o domínio permitir, versão/snapshot de consulta com política explícita ou declarar visão dinâmica com possibilidade de mudanças. Não prometer consistência histórica por usar cursor.
