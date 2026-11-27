# Gabarito — Processo e propriedade de recursos

## Pré-teste

Não. Instâncias podem ser processos com espaços privados; o programa comum não determina compartilhamento. É necessário identificar processos/threads e recursos explicitamente compartilhados.

## Exemplo trabalhado

x está na memória privada do processo filho após fork. Os descritores herdados referenciam o mesmo objeto aberto; seu offset é compartilhado. Duas estruturas de referência diferentes podem apontar para o mesmo recurso.

## Previsão

Fork: pai 7, filho 10, offset 3. Threads: ambos 10, offset 3. O número de escritas muda valores, não a relação de compartilhamento.

## Comparação

Cada edição recomputa do estado inicial. Com três: 7/10 contra 10/10, ambos offset 3. Com zero: x=7 para ambos e offset=0, embora a regra de compartilhamento continue diferente.

## Transferência

Processos podem manter caches privados, mas podem compartilhar sockets/arquivos ou memória explícita. Threads compartilham heap e exigem coordenação. Revisar ownership e operação composta sobre offsets, conexões e buffers; isolamento não deve ser presumido só por haver processos.

## Checkpoint

Copiar x para espaço privado permite mudanças independentes; copiar referências na tabela pode preservar acesso ao mesmo objeto aberto e offset. Identificar o dono de cada estado e distinguir variável, descritor e recurso.

## Múltipla escolha e justificativa dupla

Correta: C.

- A: Executar código igual não une espaços privados.
- B: A memória é privada, mas o objeto aberto herdado compartilha offset; não foi feita abertura independente.
- C: A memória é privada, mas o objeto aberto herdado compartilha offset.
- D: Inverte as relações: x é privado após fork e o objeto aberto herdado compartilha offset.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Fork e threads são modelos sequenciais, sem permissões reais, corridas, fechamento, falha de alocação nem memória explicitamente compartilhada. O caso de offset compartilhado supõe um descritor herdado para o mesmo objeto aberto; aberturas independentes podem ter offsets independentes. Proteção de processos não fornece segurança absoluta nem kernel exclusivo.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
