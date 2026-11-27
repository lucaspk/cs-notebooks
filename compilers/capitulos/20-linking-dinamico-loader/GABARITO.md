# Gabarito — Linking dinâmico e loader

## Pré-teste
pretest: Não: assinatura, representações, convenções e versões precisam concordar.

## Exemplo trabalhado
worked-observation: A tabela aponta a localização concreta; o contrato continua somar dois inteiros. Localização não altera semântica do serviço compatível.

## Previsão
predict: v1:1004 e7; v2:1012 e7; incompatible:erro e sem saída válida.

## Comparação
compare: Símbolo ausente/incompatível pode falhar na carga eager ou primeira chamada lazy. O modelo chama só uma vez e não demonstra efeitos de uma aplicação longa antes da falha.

## Transferência
design-transfer: Offsets, tamanhos, alinhamento e semântica dos campos integram o acordo; símbolo existente não prova layout igual. Versionar assinatura/layout e convenção.

## Checkpoint
checkpoint-explain: Linking resolve referências; loader prepara mapeamento/entrada; processo é instância em execução com recursos. Base altera relocação, símbolo ausente afeta resolução e ABI errada afeta o acordo mesmo se um nome existir.

## Múltipla escolha e justificativa dupla
Correta: D.
A: Nome só não define ABI ou versão esperada.
B: Lazy apenas adia a resolução e a eventual falha.
C: Endereço é localização; implementação/contrato determinam o resultado.
D: Correta: resolver a entrada para a nova posição mantém o acesso ao contrato.
mc-why-yes: relacione a regra aos dados da alternativa correta.
mc-why-not: descarte individualmente as três alternativas restantes pelas razões acima.

## Limites
checkpoint-limit: Modelo simbólico sem ELF/PE, memória real, tabelas GOT/PLT, ASLR real ou dlopen. Bibliotecas v1/v2 são cenários, não pacotes reais. Não compartilha formato objeto/ISA/ABI com arch_cpu ou os_kern; a conexão entre livros é conceitual. SO aprofunda mapeamento, permissões e criação de processo.

## Critérios de avaliação
Completa: apresenta hipótese, mecanismo, evidência concreta e conclusão, respeitando o contrato. Parcial: resultado correto sem explicar uma etapa ou sem distinguir o modelo da execução real. Revisar: confunde fases, extrapola garantias ou contradiz o exemplo. Previsão inicialmente errada pode ser recuperada pela comparação que explica a mudança.
