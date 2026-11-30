# Gabarito — Backup e restauração

## Pré-teste

Não. É necessário verificar integridade e demonstrar uma restauração utilizável, incluindo cadeia de log e dependências. O laboratório apenas simula verificação; não certifica uma cópia real.

## Previsão

Base2 exige3/4/5/6; lacuna3 bloqueia e restored=null. Base4 só exige5/6, logo restaura60/80 apesar da lacuna3. Nenhum estado parcial é publicado como sucesso.

## Comparação

Sem lacuna, bases0/2/4 examinam6/4/2 registros e chegam60/80. Base4 não volta a2. Verificação falsa bloqueia qualquer publicação mesmo que o log esteja completo.

## Múltipla escolha e justificativa dupla

A correta: base4 já contém efeito de3 e precisa apenas5/6. B ignora que log anterior à base não é necessário neste percurso; C atribui capacidade de undo retroativo que a cópia não possui.

## Aplicação mínima

Escolher alvo4, usar base<=4 e cadeia até4, restaurar isolado, verificar A70/B80 e regras do domínio, validar aplicação antes de retomar. Aceitar explicitamente a perda de commits posteriores; não usar base após o evento.

## Checkpoint: explicar

Backup permite recuperar mídia/base; checkpoint reduz recuperação local; logs conectam base ao alvo. RPO limita perda, RTO limita indisponibilidade. Bytes, banda, replay, validação e dependências afetam tempo, ausentes do contador.

## Checkpoint: transferir

Guardar/validar acesso a chaves, configuração, identidades e compatibilidade da aplicação e catálogo. Restaurar arquivos sem segredos/permissões válidos pode deixar serviço indisponível.

Critério geral: resposta completa declara hipótese, usa evidência do cenário e distingue resultado de garantia. Alternativas de projeto são aceitas quando justificam os invariantes e tratam as falhas indicadas.
