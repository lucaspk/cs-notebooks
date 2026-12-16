# Gabarito — Hash consistente

## Pré-teste

Não. Depende da regra de distribuição; no anel com tokens antigos preservados só segmentos capturados pelo novo nó mudam.

## Previsão

7:C→D,8:C→D,11:A→A. Módulo muda9/12. Virtual escolhido não equilibra exatamente:4,4,2,2.

## Comparar cenários

Anel simples move2/12 versus9/12 módulo. Virtual move2/12, muda quais hashes são movidos, mas mantém a carga e C perde as duas chaves nos dois layouts; nenhum nó antigo recebe chave que não possuía.

## Múltipla escolha e justificativa dupla

C correta. A contradiz sucessor com tokens antigos fixos. B confunde mudança de cardinalidade com remapeamento integral.

## Aplicação mínima

Exigir inventário/versão do mapa, cópia/catch-up e transição segura. Medir bytes e pedidos ponderados, não apenas número de hashes; considerar capacidade heterogênea.

## Checkpoint: explicar

Sucessor é primeiro token≥hash, com retorno ao primeiro. Token virtual atribui mais segmentos ao mesmo dono; réplica é cópia adicional do dado, ausente aqui.

## Checkpoint: transferir

Uma chave continua indivisível e pode dominar a carga; tokens redistribuem intervalos. Medir trabalho por chave e considerar subdivisão/cache/replicação conforme semântica.

Critério: exigir condição, evidência e justificativa; aceitar outras testemunhas ou desenhos que respeitem as hipóteses. Resposta parcial acerta o resultado mas omite a regra que o sustenta.
