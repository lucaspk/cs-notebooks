# Gabarito — Build e registry

## Pré-teste

Não. É referência mutável; digest permite selecionar conteúdo específico, sem garantir confiança do conteúdo.

## Exemplo trabalhado

Mudança só de fonte pode invalidar a partir desse nó, preservando os resultados anteriores das dependências se suas entradas permanecem iguais.

## Previsão

Dois nós reavaliados; referência por tag resolve digestB fictício. Com digestA fixo, resolveA.

## Comparação

Base: nenhum, quatro reavaliados. Dependências: só base preservada, três reavaliados. Nenhuma: quatro preservados e zero reavaliados, sob inputs externos fixos.

## Transferência

Digest da base, dependências e fontes, configuração/ambiente e acessos externos do build. Controlar somente tag ou somente cache não garante reprodutibilidade.

## Checkpoint

Receita constrói imagem; artefato pode ser publicado no registry; runtime seleciona e cria instância com configuração, inclusive ambiente. Nem toda alteração de runtime exige reconstruir os bytes da imagem.

## Múltipla escolha e justificativa dupla

Correta: C.

- A: RUN pertence ao build.
- B: CMD configura execução padrão, não é cada etapa de instalação.
- C: Separa nome mutável de identificador de conteúdo.
- D: Integridade/seleção não equivalem a confiança ou segurança.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Pipeline de quatro nós com dependência linear fixa; não implementa Dockerfile, BuildKit, download ou hashing. Identificadores SHA exibidos são fictícios. Não simula secrets de build, multi-stage ou metadados de plataforma; exemplos dependem de documentação oficial atual.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
