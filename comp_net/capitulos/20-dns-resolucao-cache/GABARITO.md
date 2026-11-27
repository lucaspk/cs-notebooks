# Gabarito — DNS: resolução, cache e falhas

## Pré-teste (`pretest`)

Não. Cache com TTL ainda válido pode manter IP anterior mesmo após a autoridade publicar o novo.

## Previsão (`predict`)

Positivo: em 0 consulta externa retorna .20 com TTL 60; em 20 cache .20/restante 40; em 60 novo miss retorna .21/60; em 61 cache .21/59. NXDOMAIN com negativo 30: em 0 guarda negativo; em 20 ainda negativo/restante 10; próxima consulta da lista em 60 encontra .21. Consulta adicional em 30 já poderia descobrir a correção.

## Comparar (`compare`)

NXDOMAIN é inexistência e pode ser cacheado por TTL negativo; SERVFAIL é falha de resolução e fica em cache por 5 s neste modelo. Em 20 s, esse cache de falha já expirou e há nova tentativa externa; em 2 s, ainda seria reutilizado. A retenção não prova inexistência. Recursor indisponível impede consulta à hierarquia; timeout na autoridade ocorre após tentar o caminho externo.

## Múltipla escolha (`mc-why`, `mc-others`)

A. B supõe invalidação global automática; C confunde unidades e função dos dois TTLs; D ignora cache negativo de respostas autoritativas apropriadas.

## Transferência (`design`)

Publicar TTL menor com antecedência suficiente para expirar entradas do TTL antigo, observar recursivos e manter serviço antigo compatível durante a transição. Reduzir TTL na autoridade não reescreve a expiração de cópias já armazenadas.

## Checkpoint (`checkpoint`)

Autoridade publica dados da zona; recursor busca e mantém cache para clientes. NXDOMAIN: nome não existe; NODATA: nome sem aquele tipo; SERVFAIL: falha para resolver; timeout: sem resposta no prazo. Aqui expirado não é reutilizado. TTL DNS mede segundos de retenção, TTL IP limita encaminhamento/saltos.
