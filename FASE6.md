# Fase 6 curricular — roteiro de execução

Estado em **2026-12-17: planejamento detalhado concluído; autoria pendente**. São **74 capítulos planejados e 0 publicados nesta fase**: `sec_eng`34, `soft_eng`20 e `th_cs`20. Nenhum dos três livros foi criado nesta entrega. Fases0–5 permanecem concluídas; planejar a Fase6 não conclui seu currículo.

[Catálogo e dependências](LIVROS.md) · [Quadro de trabalho](WORKBOARD.md) · [Plano de manutenção](plan.md)

## Escopo, ordem e dependências

A Fase6 já incluía segurança, engenharia de software e teoria da computação no catálogo. A primeira autoria será **segurança01–06**. Engenharia é transversal e teoria tem caminho próprio; não dependem de terminar segurança. As ondas indicam ordem editorial, sem exigir trabalho de agentes em paralelo.

| Trilha | Pré-requisitos | Ligação com conteúdo existente | Entrega final |
| --- | --- | --- | --- |
| `sec_eng` | Redes/HTTP/TLS, SO/isolamento, bancos, falhas/operação distribuídas | Aprofunda IAM/segredos e responsabilidades de dist_ops, isolamento de os_kern e parâmetros/contratos de dados; introduz browser e identidade antes de usá-los | Checkout multi-tenant sob abuso, recuperação e mudança |
| `soft_eng` | paradigms e vv_eng; dsa para ler modelos | Aplica contratos/testes, migração de db_sys e entrega de dist_ops; não repete capítulos introdutórios | Mudança de regra preservando compatibilidade e operação |
| `th_cs` | math_disc e dsa; parsing de compilers é apoio | Formaliza linguagens, computabilidade e classes; não refaz algoritmos de grafos ou o frontend de compilador | Classificar problema, modelo, garantia e limite |

O primeiro capítulo de cada trilha será referência de densidade para o livro; até existir, usar o molde do README e dist_ops/26. Todos os termos e exemplos exigidos por uma pergunta aparecem antes dela. Pré-requisito externo não dispensa contexto mínimo local.

## Ponte com a Fase5 e limites de escopo

- Segurança: usar o histórico de reserva/ACK/restore do dist_ops26 e acrescentar adversário, tenant e autoridade comprometida. Disponibilidade, integridade e confidencialidade precisam de critérios separados.
- Engenharia: evoluir o mesmo domínio com requisitos, contratos, migração e rollout. Segurança e compatibilidade entram no aceite da mudança.
- Teoria: distinguir implementação defeituosa, limite do experimento e impossibilidade do problema geral. Um teste que termina por orçamento não decide se uma máquina para.
- Laboratórios permanecem estáticos, locais e determinísticos; sem contas, endpoints externos, exploits executáveis, scanners ou recursos pagos. Exemplos de entrada são dados inertes. Não executar shell, SQL, HTML inserido ou desserialização de tipos fornecidos pelo estudante.
- Criptografia é modelada por propriedades e contratos; não criar primitivas próprias para uso real nem apresentar verificador abstrato como biblioteca segura. Recomendações de algoritmos/parâmetros e detalhes de browser/protocolos serão conferidos em fontes oficiais na autoria.
- Não há testes reais de navegador/rede/cloud, conforme preferência do usuário. Testes Node/VM e validação estática verificam modelos e integração local, não aparência, políticas reais de navegador ou segurança de produção.

## sec_eng — Engenharia de segurança (34 capítulos)

Todos os slugs abaixo estão **planejados**. Antes da autoria, copiá-los para o MAPEAMENTO do livro e registrar objetivos no README local; depois manter o mapa local como sequência canônica. Mudanças de roteiro devem atualizar este documento e o livro juntos.

| NN | Slug previsto | Objetivo observável | Experimento / evidência esperada |
| --- | --- | --- | --- |
| 01 | `01-ativos-propriedades` | Definir ativos e propriedades de segurança. | Classificar impacto de leitura, alteração e interrupção de pedidos; distinguir confidencialidade, integridade e disponibilidade. |
| 02 | `02-fronteiras-confianca` | Rastrear dados através de fronteiras de confiança. | Marcar origem, destino, identidade e controles no caminho browser→API→estoque; rede interna não implica confiança. |
| 03 | `03-modelagem-ameacas` | Ligar capacidade do adversário a abuso e controle. | Comparar duas agendas de abuso com pré-condições explícitas, controle e risco residual; sem pontuação de risco inventada. |
| 04 | `04-menor-privilegio` | Restringir autoridade por operação e recurso. | Comparar concessão ampla/estreita, negação padrão e acesso emergencial com validade; verificar matriz de acessos. |
| 05 | `05-cripto-propriedades` | Escolher a propriedade criptográfica necessária. | Comparar sigilo, autenticidade, integridade e origem em envelopes abstratos; declarar atacante e confiança nas chaves. |
| 06 | `06-hash-mac-assinatura` | Distinguir hash, MAC e assinatura. | Modificar mensagem e variar conhecimento da chave; hash público não autentica remetente, assinatura não cifra. |
| 07 | `07-aead-nonces` | Preservar unicidade de nonce sob uma chave. | Detectar colisão de pares chave/nonce após reinício e validar metadados autenticados em modelo de AEAD, sem cifra própria. |
| 08 | `08-senhas-derivacao` | Separar armazenamento de senha de cifra reversível. | Comparar salt por usuário e custo abstrato de derivação/resistência a tentativas; sem parâmetros de produção ou benchmark. |
| 09 | `09-tls-identidade` | Verificar identidade além de cifrar o canal. | Avaliar nome esperado, cadeia confiável e validade em cenários de TLS; não implementar handshake ou certificados reais. |
| 10 | `10-autenticacao-recuperacao` | Analisar login, fatores e recuperação de conta. | Variar fatores independentes, tentativas e canal de recuperação; demonstrar quando o fallback enfraquece o fluxo. |
| 11 | `11-sessoes-ciclo-vida` | Rastrear criação, rotação, expiração e revogação. | Comparar estados de sessão e cookies sob login/logout, roubo e recuperação; explicitar sessão server-side versus credencial autônoma. |
| 12 | `12-autorizacao-politicas` | Avaliar identidade, ação, recurso e contexto. | Comparar regras de papéis e atributos, negação padrão e prevalência definida; explicitar limites de RBAC/ABAC simplificados. |
| 13 | `13-objetos-tenants` | Impedir acesso cruzado entre donos e tenants. | Enumerar pedidos de dois tenants e aplicar autorização no servidor; identificador imprevisível não substitui verificação. |
| 14 | `14-tokens-validacao` | Validar token para destinatário e finalidade. | Verificar emissor, audiência, prazo e algoritmo permitido além de integridade em modelo de JWT; não confundir decode com validação. |
| 15 | `15-oauth-oidc` | Separar delegação de acesso de identidade. | Rastrear authorization code, PKCE e validação de retorno; access token não é ID token, OAuth não é sozinho um protocolo de login. |
| 16 | `16-origens-cors` | Separar origem, leitura cross-origin e autorização. | Calcular origem por esquema/host/porta, credenciais e resposta legível; CORS não autentica cliente nem bloqueia toda emissão. |
| 17 | `17-csrf` | Vincular ação autenticada à intenção da sessão. | Comparar token anti-CSRF, checagem de origem e SameSite sob requisições sintéticas; CORS sozinho não é proteção suficiente. |
| 18 | `18-xss-contextos` | Preservar separação de dados e código na saída. | Comparar contextos HTML/atributo/URL e sinks seguros com strings inertes; CSP é defesa adicional, não substituto de encoding. |
| 19 | `19-sql-parametros` | Preservar estrutura da consulta diante de entradas. | Comparar concatenação com parâmetros e allowlist para identificadores numa gramática SQL mínima, sem banco ou execução. |
| 20 | `20-comandos-argumentos` | Evitar interpretação de dados por shell. | Comparar vetor de argumentos com concatenação em uma gramática abstrata; argumentos também exigem contrato da ferramenta, sem executar processos. |
| 21 | `21-caminhos-toctou` | Confinar acesso a arquivos sob mudança de resolução. | Rastrear normalização, raiz permitida e troca de link entre checar e usar; não prometer que filtrar texto elimina TOCTOU. |
| 22 | `22-ssrf-destinos` | Restringir requisições feitas pelo servidor. | Comparar esquema, endereço resolvido e redirecionamentos em destinos fictícios; política precisa cobrir cada etapa e ponto de conexão. |
| 23 | `23-uploads-limites` | Tratar arquivo recebido como conteúdo não confiável. | Comparar tipo declarado, validação, limite e armazenamento fora de execução; nome/extensão não provam conteúdo seguro. |
| 24 | `24-desserializacao` | Restringir reconstrução de objetos a dados esperados. | Comparar esquema de dados permitido com seleção arbitrária de tipos em modelo inerte; não instanciar classes ou avaliar entrada. |
| 25 | `25-memoria-limites` | Identificar acesso fora de limites e vida útil. | Percorrer índice/tamanho e referência após liberação numa memória abstrata; ligar validação, linguagem e isolamento a limites distintos. |
| 26 | `26-abuso-recursos` | Conservar orçamento sob uso adverso. | Rastrear custo por usuário/tenant, fila e tamanho de entrada; rate limit, quota e admissão têm escopos diferentes. |
| 27 | `27-segredos-ciclo-vida` | Conter vazamento e revogar autoridade exposta. | Rastrear obtenção, cache, exposição em log e rotação; segredo fora do código ainda pode vazar pelo processo ou pipeline. |
| 28 | `28-containers-fronteiras` | Limitar autoridade de workloads e runtime. | Comparar usuário, capabilities, mounts e acesso ao socket do runtime; kernel compartilhado e política de admissão são fronteiras explícitas. |
| 29 | `29-supply-chain` | Relacionar dependência, artefato e procedência. | Rastrear grafo de dependências, digest, SBOM e atestação com verificador abstrato; assinatura não prova ausência de vulnerabilidade. |
| 30 | `30-pipeline-confianca` | Separar código não confiável de credenciais de entrega. | Comparar jobs de PR/build/deploy, escopo de token, artefato aprovado e proteção de ambiente; sem executar CI externo. |
| 31 | `31-auditoria-evidencia` | Registrar eventos úteis sem expor credenciais. | Reconstruir decisão de acesso por eventos mínimos, com acesso/retenção e lacunas explícitas; logs não são verdade completa. |
| 32 | `32-privacidade-dados` | Minimizar coleta e delimitar retenção. | Rastrear dado pessoal em cache, logs e backup; pseudonimização não implica anonimização, exclusão exige política coerente. |
| 33 | `33-incidentes-seguranca` | Conter comprometimento e recuperar confiança. | Priorizar revogação, isolamento, preservação de evidência e restore confiável; distinguir serviço disponível de autoridade ainda comprometida. |
| 34 | `34-design-seguro-minimo` | Integrar abuso, controle e risco residual. | Projetar checkout multi-tenant com sessão, autorização por objeto, dados parametrizados, cadeia de entrega e restore sem reabrir acesso revogado. |

## soft_eng — Engenharia de software (20 capítulos)

Todos os slugs abaixo estão **planejados**. Antes da autoria, copiá-los para o MAPEAMENTO do livro e registrar objetivos no README local; depois manter o mapa local como sequência canônica. Mudanças de roteiro devem atualizar este documento e o livro juntos.

| NN | Slug previsto | Objetivo observável | Experimento / evidência esperada |
| --- | --- | --- | --- |
| 01 | `01-requisitos-observaveis` | Transformar intenção em comportamento verificável. | Comparar requisitos ambíguos e cenários com atores, limites e resultados. |
| 02 | `02-criterios-aceite` | Definir aceites e casos de fronteira. | Vincular requisitos a exemplos positivos/negativos e distinguir conclusão de cobertura. |
| 03 | `03-dominio-invariantes` | Localizar invariantes e donos das regras. | Comparar regra duplicada em endpoints com regra na fronteira de domínio. |
| 04 | `04-coesao-acoplamento` | Avaliar impacto de mudança entre módulos. | Percorrer grafo de dependências sob mudanças concretas; contagem de arestas é indício, não qualidade absoluta. |
| 05 | `05-modulos-encapsulamento` | Ocultar decisões que variam. | Comparar API de módulo com acesso direto ao estado; observar alteração que atravessa fronteiras. |
| 06 | `06-dependencias-portas` | Separar política de detalhes substituíveis. | Trocar adaptador de persistência mantendo contrato; inversão não exige interface em toda função. |
| 07 | `07-contratos-erros` | Especificar entrada, saída e erro observável. | Avaliar pré/pós-condições, erro de domínio e infraestrutura; preservar informação útil sem vazamento. |
| 08 | `08-apis-compatibilidade` | Comparar compatibilidade de fonte e comportamento. | Variar consumidor antigo/novo e forma de retorno; campo extra não é universalmente compatível. |
| 09 | `09-evolucao-dados` | Migrar contrato sem quebrar coexistência. | Planejar expand/backfill/contract com leitores e escritores de versões diferentes; rollback após escrita precisa de condição. |
| 10 | `10-refatoracao-comportamento` | Mudar estrutura preservando contrato escolhido. | Comparar rastros antes/depois e distinguir refatoração de alteração funcional. |
| 11 | `11-legado-caracterizacao` | Estabelecer comportamento observado antes de mudar. | Distinguir teste de caracterização de especificação correta e isolar efeito não determinístico. |
| 12 | `12-estrategia-verificacao` | Escolher evidência para risco de mudança. | Distribuir contrato/propriedade/integração por fronteira; aplicar vv_eng sem repetir a introdução de AAA/TDD. |
| 13 | `13-git-revisao` | Tornar mudança pequena e revisável. | Interpretar DAG sintético de commits e conflito semântico; não usar rebase ou merge reais no laboratório. |
| 14 | `14-builds-ci` | Identificar entradas de uma entrega reproduzível. | Rastrear fontes, ferramentas, dependências e artefatos; teste verde e build reproduzível não provam equivalência funcional. |
| 15 | `15-adrs-tradeoffs` | Justificar decisão sob restrições explícitas. | Comparar alternativas por cenários, consequências e gatilho de revisão; sem ranking universal fictício. |
| 16 | `16-debito-priorizacao` | Priorizar custo de mudança e risco. | Comparar intervenções com hipóteses, dependências e incerteza; métrica sintética não é retorno financeiro real. |
| 17 | `17-integracao-eventos` | Escolher contrato síncrono ou assíncrono. | Comparar resposta, intenção durável e compatibilidade de eventos; apoiar-se em dist_res para falhas de entrega. |
| 18 | `18-entrega-flags` | Separar deploy, ativação e retirada. | Rastrear flag por população, versões coexistentes e remoção; desligar flag não desfaz efeito já persistido. |
| 19 | `19-ownership-handoff` | Preservar responsabilidade e evidência entre equipes. | Relacionar dono, contrato, runbook, mudança e incidente; medir completude de handoff contra cenário concreto. |
| 20 | `20-design-evolutivo` | Integrar mudança funcional com compatibilidade e entrega. | Adicionar regra ao checkout e justificar fronteiras, migração, evidência, revisão, ativação e reversibilidade. |

## th_cs — Teoria da computação (20 capítulos)

Todos os slugs abaixo estão **planejados**. Antes da autoria, copiá-los para o MAPEAMENTO do livro e registrar objetivos no README local; depois manter o mapa local como sequência canônica. Mudanças de roteiro devem atualizar este documento e o livro juntos.

| NN | Slug previsto | Objetivo observável | Experimento / evidência esperada |
| --- | --- | --- | --- |
| 01 | `01-linguagens-problemas` | Representar problema de decisão como linguagem. | Enumerar palavras de alfabeto finito e separar instância, codificação e resposta. |
| 02 | `02-automatos-deterministicos` | Rastrear execução de DFA. | Consumir palavra, exibir estado e verificar aceitação após toda entrada; definir transição total. |
| 03 | `03-automatos-nao-deterministicos` | Rastrear conjunto de estados de NFA. | Comparar caminhos e construção de subconjuntos, incluindo epsilon-fecho; não interpretar como execução paralela real. |
| 04 | `04-expressoes-regulares` | Relacionar expressão formal e autômato. | Comparar linguagens em exemplos e transformação estruturada; regex de engine com backreferences não é o mesmo formalismo. |
| 05 | `05-limites-regulares` | Justificar linguagem não regular. | Usar a^n b^n com argumento para toda decomposição permitida; enumeração limitada ilustra, não prova pumping lemma. |
| 06 | `06-gramaticas-livres-contexto` | Derivar palavras em CFG. | Exibir derivação e árvores distintas para ambiguidade; ligar ao parsing de compilers sem repetir lexer. |
| 07 | `07-automatos-pilha` | Relacionar pilha e reconhecimento. | Rastrear push/pop de a^n b^n; declarar convenção de aceitação e distinguir PDA geral de determinístico. |
| 08 | `08-limites-livres-contexto` | Justificar linguagem fora das CFL. | Usar a^n b^n c^n e restrições de decomposição; teste finito não certifica não pertinência à classe. |
| 09 | `09-maquinas-turing` | Rastrear fita, estado e transição. | Executar máquina pequena com limite de passos visível; ultrapassar limite não significa rejeição ou não parada provada. |
| 10 | `10-decidir-reconhecer` | Separar decisor de reconhecedor. | Comparar aceitar, rejeitar e execução que pode continuar; duas semidecisões e dovetailing explicitam hipóteses. |
| 11 | `11-codificacao-universal` | Tratar máquina e entrada como dados. | Rastrear codificação finita e simulação universal limitada; não tratar simulação finita como decisão universal. |
| 12 | `12-problema-parada` | Explicar diagonalização da parada. | Construir argumento de contradição assumindo um decisor; agenda finita ilustra e não substitui a prova. |
| 13 | `13-reducoes-decidibilidade` | Transportar decisão pela direção correta. | Compor transformação total computável e decisor hipotético; escrever equivalência sim/não nos dois sentidos. |
| 14 | `14-rice-propriedades` | Delimitar indecidibilidade de propriedade semântica. | Classificar propriedade não trivial da linguagem reconhecida versus atributo sintático; enunciar alcance do teorema. |
| 15 | `15-tempo-espaco-p` | Definir recursos e classe P. | Contar passos por tamanho de codificação e distinguir custo de uma instância de limite assintótico. |
| 16 | `16-np-certificados` | Verificar certificado em tempo polinomial. | Validar clique proposto contra grafo e codificação; NP não significa não polinomial e busca pode ter custo distinto. |
| 17 | `17-reducoes-polinomiais` | Preservar resposta com transformação polinomial. | Comparar tamanho de saída e composição; pseudopolinomial não basta para redução polinomial em codificação binária. |
| 18 | `18-sat-3sat` | Converter cláusulas para 3SAT com variáveis auxiliares. | Verificar equivalência por extensão/projeção de atribuição; apresentar SAT como problema e seu teorema de completude separadamente. |
| 19 | `19-np-completude` | Demonstrar pertinência a NP e NP-dificuldade. | Construir redução 3SAT→CLIQUE com testemunhas; não concluir P≠NP nem dificuldade de toda instância. |
| 20 | `20-design-limites` | Escolher modelo e garantia compatíveis com problema. | Comparar decisão exata, domínio restrito, heurística e limite de execução; documentar o que pode ser provado e o que só foi observado. |

## Ondas de implementação

Cada onda termina com revisão pedagógica, modelos/testes locais, manutenção do livro, refresh do quadro e diário. Publicar capítulo exige index, gabarito completo, metadados ready e links válidos; a contagem só aumenta após validação. O aceite de um livro não encerra os outros.

| Trilha | Onda | Slugs / sequência | Condição de entrada e saída |
| --- | --- | --- | --- |
| Segurança | 1 | 01–06: ativos, fronteiras, ameaças, privilégio e propriedades criptográficas | Criar livro/mapa34; cap01 como referência. Saída: explicar ameaça→pré-condição→controle→risco residual, sem confundir hash com autenticação |
| Segurança | 2 | 07–15: nonce, senhas, TLS, autenticação, sessões, autorização e delegação | Propriedades05–06 antes de tokens e login. Saída: separar validade criptográfica, identidade e autorização por objeto |
| Segurança | 3 | 16–24: browser e interpretação de entrada | Sessões11 antes de CSRF; origens16 antes de CSRF/XSS. Saída: prever acesso/leitura/efeito em exemplos inertes e indicar fronteira aplicada |
| Segurança | 4 | 25–30: memória, abuso, segredos, containers e cadeia de entrega | Fronteiras02/04 e identidade10–15. Saída: rastrear autoridade e artefato da entrada até produção, sem confiar só em assinatura ou container |
| Segurança | 5 | 31–34: auditoria, privacidade, incidente e projeto | Ondas anteriores. Saída: aceite do livro com recuperação de confiança e risco residual documentado |
| Engenharia | 1 | 01–06: requisitos, invariantes e módulos | Base vv_eng/paradigms. Saída: mudança com critérios e fronteiras de responsabilidade |
| Engenharia | 2 | 07–12: contratos, evolução, refatoração e legado | Módulos e invariantes. Saída: evidência antes/depois e compatibilidade por consumidor/versão |
| Engenharia | 3 | 13–20: revisão, entrega, decisões e projeto | Contratos e estratégia de verificação. Saída: aceite de mudança, documentação, migração e reversibilidade |
| Teoria | 1 | 01–08: linguagens e autômatos | Conjuntos, indução e algoritmos. Saída: rastro de reconhecimento e argumentos dos limites regulares/CFL |
| Teoria | 2 | 09–14: computabilidade | Codificações e modelos de linguagem. Saída: distinguir reconhecimento/decisão e escrever redução no sentido correto |
| Teoria | 3 | 15–20: complexidade e limites | Máquinas e reduções; custo por tamanho de entrada. Saída: certificado, redução polinomial e interpretação correta de NP-completude |

## Primeiro passo de autoria — definido e pendente

1. Criar `sec_eng` pelo gerador do repositório, usando título **Engenharia de segurança**. Registrar34 slugs no README, MAPEAMENTO e metadados; não ativar links de capítulos ausentes.
2. Reivindicar os slugs exatos `01-ativos-propriedades`, `02-fronteiras-confianca`, `03-modelagem-ameacas`, `04-menor-privilegio`, `05-cripto-propriedades`, `06-hash-mac-assinatura` no WORKBOARD.
3. Curar01 e usá-lo como referência antes de produzir02–06. Cenário: pedidos de dois tenants, consulta/alteração/interrupção e três propriedades distintas. Tabela explícita de consequências, ator, capacidade e controle; sem escala universal de risco.
4. Preparar lógica pura compartilhada de classificação/fronteiras/permissões e envelopes abstratos, adaptadores locais e componentes existentes. A tabela de propriedades criptográficas explicita o que é hipótese, não cálculo criptográfico.
5. Completar HTML e GABARITO de cada página, validar ready, executar manutenção e testes locais apropriados. Registrar contagens reais e limites; atualizar hub/PWA somente quando houver livro navegável.

Entrega inicial esperada: **6/34 de segurança, 6/74 na fase**. Até executar esses passos, o estado continua0/74; diretórios e capítulos não foram criados por este planejamento.

## Critérios de aceite

### Por capítulo e por livro

- Objetivo único; termos/contexto e exemplo mínimo antes da previsão; controles rotulados com unidades/domínio; comparação que altera uma hipótese; MC com defesa da correta e refutação de cada distrator; aplicação, checkpoints de explicação/transferência e gabarito completo único fechado ao final, depois dos limites.
- Modelos puros IIFE com export Node guardado e sem require no carregamento clássico; entradas estritas, estado novo e limites finitos explícitos. Nenhum texto genérico de scaffold ou instrução de CLI nas páginas do estudante.
- Testes locais por invariantes, contraexemplos e referências independentes quando aplicável. Conferir scripts clássicos e campos reais em VM, opções/defaults/fronteiras, links, navegação, mapa/metadados, gabaritos e manutenção idempotente. Registrar o comando usado e contagem observada, sem prometer número de testes antes da implementação.
- Segurança34: cada controle precisa de ameaça, pré-condição, ponto de aplicação e risco residual; autenticado não significa autorizado, canal cifrado não basta para identidade, assinatura não atesta inocuidade, backup não remove comprometimento.
- Engenharia20: comparar alternativas sob um requisito concreto; refatoração exige contrato preservado e evidência; testes de caracterização não legitimam defeitos; entrega deve explicitar dados, consumidores e reversibilidade.
- Teoria20: enunciado com quantificadores/hipóteses e argumento geral nos capítulos de limites; laboratórios finitos apenas ilustram. Redução preserva sim/não e respeita recurso; NP não significa não polinomial; NP-completo não prova P≠NP. Incluir tamanho de entrada e codificação, não apenas valor numérico.

### Aceite integrado da Fase6

Exige **74/74 revisados**, três livros aceitos e cenário integrando as três trilhas, com evidência local e limites. Proposta de cenário: mudança no checkout multi-tenant que adiciona regra de acesso e auditoria, sob repetição, recuperação e credencial comprometida.

| Critério | Evidência necessária |
| --- | --- |
| Requisito e ameaça | Ativo, ator, permissão por objeto/tenant, abuso previsto, impacto e critério positivo/negativo de aceite |
| Contrato e mudança | Regra de domínio, consumidores antigos/novos, migração, rollout, rollback após escrita e responsabilidade pela decisão |
| Controle e recuperação | Sessão, autorização server-side, separação de dados/código, segredo/artefato, auditoria minimizada e restore sem ressuscitar acesso revogado |
| Modelo e limites | Máquina de estados para ciclo finito de sessão/acesso, contrato de parada e orçamento do verificador; não alegar decisão geral de comportamento de qualquer programa |
| Correção e evidência | Invariantes de isolamento e efeitos, rastros antes/depois, testes adversos locais e contraexemplo ao remover uma proteção |
| Argumentação | Distinguir propriedade demonstrada no modelo, teste observado, hipótese operacional e limite teórico; registrar riscos residuais e alternativa descartada por motivo concreto |

A integração pode referenciar os projetos finais dos três livros e incluir um verificador finito próprio. Não precisa unir seus motores nem inventar uma prova de segurança de produção. O aceite curricular depende da cobertura e evidência, não de certificação OWASP/NIST ou auditoria real.

## Fontes de referência para autoria

Fontes consultadas em2026-12-17 para orientar o escopo. São referências de conteúdo; os74 slugs e sua ordem são decisões editoriais deste repositório, não um currículo prescrito por essas fontes.

- [OWASP ASVS — projeto e releases](https://github.com/OWASP/ASVS): requisitos de verificação de aplicações; usar release identificada na autoria, evitando referência solta a branch mutável.
- [NIST SP800-218, SSDF1.1 final](https://csrc.nist.gov/pubs/sp/800/218/final): práticas de desenvolvimento seguro. A [tabela oficial de publicações](https://csrc.nist.gov/projects/ssdf/publications) distingue versão final de rascunho; conferir status ao citar revisões futuras.
- [IETF RFC9700 — OAuth2.0 Security BCP](https://www.rfc-editor.org/info/rfc9700/): referência para delegação; a autoria deve conferir também especificações oficiais de OIDC e fluxos de browser aplicáveis, sem tratar OAuth e autenticação como sinônimos.
- [MIT18.404J — programa de Teoria da Computação](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/pages/syllabus/): linguagens, computabilidade e complexidade; este livro adota subconjunto introdutório, sem exigir hierarquias, oráculos ou provas interativas.

Aprofundamentos futuros (criptografia formal, exploração binária real, verificação formal de programas, classes avançadas de complexidade) não contam para os74 capítulos. Qualquer extensão deve ser mapeada e priorizada explicitamente.
