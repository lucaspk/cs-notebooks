# Gabarito — Modelo relacional e esquema

## Pré-teste
Mudar 20 para 21 altera a instância. Se ambos pertencem ao domínio já declarado, o esquema permanece igual. Não é preciso criar outra coluna ou mudar seu tipo.

## Previsão
Ao elevar mínimo a 18, Bia(17) viola o domínio, embora a terceira linha continue válida. A proposta inteira torna-se inválida. Inverter linhas não muda valores, identidade ou validade.

## Comparação
Com mínimo 0: válida tem 3 tuplas distintas e passa; texto "22" tem 3 mas viola tipo/domínio; -1 tem 3 mas viola domínio, mantendo o tipo inteiro; (1,Caio,22) tem 3 distintas e viola chave nas duas linhas de ID 1; (1,Ana,20) tem 2 tuplas distintas em 3 linhas propostas e viola chave. Aumentar mínimo para 18 também invalida Bia, não somente a candidata. Crédito parcial para detectar rejeição sem distinguir tipo, domínio e unicidade.

## Múltipla escolha
A correta. As três linhas diferem como tuplas completas, mas duas compartilham a chave 1. B confunde igualdade de chave com igualdade de tupla completa. C usa nome como substituto da chave declarada; nomes diferentes não liberam ID repetido. Justificar ambas as erradas.

## Aplicação mínima
Exemplo: Produtos.id inteiro positivo único; preço numérico >= 0. Instância válida (1,10); inválida (1,-1). Trocar preço 10 por 12 é alteração de dados; mudar regra para preço >= 5 altera esquema. Aceitar outros domínios consistentes e exemplos verificáveis.

## Checkpoint
Esquema é estrutura/regras; instância são dados atuais; domínio é conjunto de valores permitidos. Três tuplas distintas podem conter (1,Ana,20) e (1,Caio,22), violando unicidade da coluna id.

## Transferência
Auditar registros antes de ativar a regra; verificar se idade está errada com evidência, manter domínio antigo se a nova restrição não reflete a escola, ou adotar política explícita de legado com esquema correspondente. Não inventar idade para satisfazer um teste: validade sintática não prova verdade do fato. Critério é uma decisão explícita de negócio e tratamento dos registros existentes.
