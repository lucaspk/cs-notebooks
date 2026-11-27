# Sistemas operacionais — playground

Fase curricular **2c**. **31/31 capítulos publicados e revisados; cinco ondas concluídas.** Aceite do caderno em 2026-11-26, sujeito à integração da Fase 2 pelo revisor.

## Objetivo e pré-requisitos

Explicar como o kernel controla CPU, RAM e dispositivos e oferece processos, arquivos e isolamento; diagnosticar bloqueio, pressão de memória, perda de dados e ciclo de contêineres sob hipóteses explícitas.

Pré-requisitos recomendados: `dsa` (filas, tabelas e custo); `arch_cpu` (ISA, endereços, privilégio, cache/RAM/HDD/SSD, interrupções/DMA e MMU). Loader retoma objetos/linking de `compilers` com recapitulação suficiente no próprio capítulo. Cada unidade apresenta seus termos antes das previsões.

## Roteiro e fronteiras

[MAPEAMENTO](capitulos/MAPEAMENTO.md) é a fonte canônica dos slugs, pré-requisitos e experimentos.

| Onda | Capítulos | Resultado |
| --- | --- | --- |
| 1 | 01–06 | Processos, estados, proteção, escalonamento e IPC |
| 2 | 07–10 | Alocação de RAM, paginação, substituição e swap |
| 3 | 11–19 | Arquivos, I/O, persistência, loader e boot |
| 4 | 20–24 | VMs, recursos, namespaces e segurança básica |
| 5 | 25–31 | Docker/Compose local, responsabilidades cloud e diagnóstico |

prog_conc aprofunda sincronização e transações; comp_net explica redes/portas e rede de contêineres; db_sys aprofunda WAL e transações; dist_ops trata orquestração, Kubernetes e cloud completo; sec_eng aprofunda proteção. Execução local de contêineres não pressupõe sistema distribuído.

## Critérios de conclusão

Todos os 31 capítulos precisam de conceitos, exemplo trabalhado, previsão, laboratório manipulável, comparação, MC com justificativa dupla, transferência, checkpoint, limites e gabarito completo. Modelos puros usam scripts clássicos e export Node protegido. Testes Node verificam invariantes e casos adversos; análise estática verifica publicação, navegação e gabaritos. Não executar testes reais de navegador, conforme preferência do usuário.

Labs são modelos pequenos e determinísticos: não executam syscalls, Docker, máquinas virtuais, discos nem serviços cloud reais. Tempo é unidade didática. Persistência pressupõe escritas e troca de raiz atômicas nas unidades definidas; detalhes dependentes de plataforma devem ser declarados. Referências Linux/Docker oficiais são vinculadas nos capítulos correspondentes, consultadas em 2026-11-26.

## Ligações entre os cadernos

| Base | Retomada em SO |
| --- | --- |
| [ISA e chamadas](../arch_cpu/capitulos/10-chamadas-pilha/index.html) | Processo e contexto 01–05; loader 18 |
| [RAM](../arch_cpu/capitulos/15-ram-enderecos-conteudo/index.html), [MMU](../arch_cpu/capitulos/23-mmu-paginas-protecao/index.html) e [TLB](../arch_cpu/capitulos/24-tlb-falta-pagina/index.html) | Alocação/paginação/substituição/swap 07–10 |
| [HDD](../arch_cpu/capitulos/19-hdd-busca-rotacao/index.html), [SSD](../arch_cpu/capitulos/20-ssd-paginas-blocos/index.html) e [DMA](../arch_cpu/capitulos/22-polling-interrupcoes-dma/index.html) | Arquivos, cache de páginas e drivers 11–14 |
| [Privilégio](../arch_cpu/capitulos/25-privilegio-excecoes/index.html) e [virtualização de hardware](../arch_cpu/capitulos/30-virtualizacao-traducao-aninhada/index.html) | Syscalls 03; VMs e fronteiras 20–24 |
| [Objetos/linking](../compilers/capitulos/19-relocacao-linking/index.html) e [linking dinâmico](../compilers/capitulos/20-linking-dinamico-loader/index.html) | Mapeamentos/loader 18, diferentes da carga do kernel em 19 |

A dependência de estudo não impede autoria em paralelo. Mecanismos são recapitulados antes das previsões; os links apontam para capítulos publicados dos outros dois cadernos, sem transferir sua autoria para este livro.

## Aceite do caderno — 2026-11-26

| Critério | Evidência |
| --- | --- |
| Cobertura | 31 slugs do MAPEAMENTO publicados; cinco ondas com processos, RAM, arquivos/I/O/persistência, loader/boot, VMs/contêineres e ponte cloud. |
| Pedagogia | Exemplo antes da previsão; lab com entradas rotuladas, rastro em três colunas, comparação, MC com justificativa dupla, transferência, checkpoint e limites; 31 gabaritos completos. Posições corretas A/B/C/D distribuídas em 8/8/8/7. |
| Processos e memória | Memória privada e objeto aberto compartilhado separados; RR em 1200 cenários com conservação e métricas; LRU em 21845 sequências curtas contra referência independente e monotonicidade; FIFO Belady 9→10 faltas. |
| Arquivos e persistência | Enumeração independente de bytes para blocos/EOF; verificações de caminho/permissão, cache/writeback, energia, journal com checkpoint parcial (9,7) e replay idempotente, publicação CoW. |
| Isolamento e ciclo local | Relógio independente de quota por período, controle ancestral, combinações de autorização, namespaces e domínios de falha; camada/volume, sinais, cache/tag/digest e started/healthy. |
| Síntese | Recriação descarta camada, enquanto queda com mesma instância pode preservar camada sincronizada: testes independentes não confundem vida útil e durabilidade. |
| Compatibilidade estática | 31 apps/modelos/bibliotecas como scripts clássicos em VM Node sem require, módulo ou navegador real; defaults, seletores e checkboxes exercitados; links/nav e gabarito único fechado após limites. |
| Manutenção e testes | `node --test os_kern/lib/*.test.js os_kern/capitulos/*/model.test.js`: **72 testes verdes**. Finalização dos 31 capítulos e maintain-book executados; integração/catalogação e refresh-workboard ficam com o agente coordenador. |

Nenhum slug obrigatório apenas planejado. O capítulo 01 é a referência de tom; revisão do coordenador refinou o lab de compartilhamento, distratores, checkpoint parcial do journal e a distinção entre persistência e recriação.

## Limitações conscientes

Todos os labs são simulações pequenas; não executam kernel, syscalls, Docker, VMs ou serviços cloud. Custos de HDD/SSD e despacho são fictícios, cgroup v2 é reduzido a um worker com períodos alinhados, permissões não incluem ACL/LSM e capacidades não reproduzem todos os caminhos Linux. Persistência assume atomicidade e dispositivo que respeita confirmações; snapshot local não é backup. Dockerfile/Compose ilustrativos usam imagens fictícias e não são um projeto instalável.

Sem testes reais de navegador, conforme solicitação do usuário: VM/static não garantem inspeção visual, execução real file:// ou publicação Pages. O livro cobre fundamentos de segurança já necessários; rede avançada, Kubernetes, operação cloud completa e segurança aprofundada continuam nos cadernos/fases previstos em LIVROS.md. Não há pendência obrigatória ocultada como extensão.
