# Gabarito — Loader e bibliotecas

## Pré-teste

Não. Loader e kernel precisam preparar recursos/mapeamentos e transferir controle; o artefato é só a descrição carregável.

## Exemplo trabalhado

O formato preserva referência relativa e informação de carga; somar a nova base resolve o endereço virtual neste modelo.

## Previsão

Referência544; se faltar a dependência obrigatória, falha sem iniciar a aplicação e não há alvo resolvido no resultado.

## Comparação

Passos alinhados são válidos;257 é rejeitado porque o formato didático exige múltiplo de 16. Não extrapolar esse alinhamento para todos os executáveis.

## Transferência

Falha de resolução de dependência/carga do executável já produzido. Inspecionar artefato/contrato de busca e compatibilidade, sem concluir que parser da fonte rodou na inicialização.

## Checkpoint

Fonte analisada gera código/objeto; linking combina objetos/símbolos e produz executável; loader mapeia e ajusta o necessário, prepara contexto e transfere controle. Nem todo formato/linguagem usa exatamente essas etapas separadas.

## Múltipla escolha e justificativa dupla

Correta: D.

- A: Análise léxica pertence à compilação.
- B: Aplicação normalmente inicia em modo usuário.
- C: Loader mapeia artefatos já produzidos; não exige recompilar toda fonte a cada carga.
- D: É a preparação de execução a partir do artefato.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Formato inventado sem ELF/PE real, ASLR aleatório, permissões de usuário, resolução preguiçosa ou relocadores reais. Base é virtual. Falta de biblioteca é condição booleana para destacar dependência, sem buscar arquivos do host.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
