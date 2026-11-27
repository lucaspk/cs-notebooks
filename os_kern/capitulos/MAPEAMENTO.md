# Mapeamento — Sistemas operacionais

Fase curricular **2c**. **31/31 capítulos publicados e revisados; cinco ondas concluídas.** Aceite e limitações no README do livro. Identificadores canônicos para reivindicações.

| NN | Slug | Título | Onda | Pré-requisitos internos | Experimento / resultado esperado |
| --- | --- | --- | --- | --- | --- |
| 01 | `01-processo-recursos` | Processo e propriedade de recursos | 1 | arch_cpu: endereçamento, ISA, proteção e MMU; dsa: filas e tabelas | Distinguir programa, processo, memória privada e descritores. |
| 02 | `02-estados-threads` | Estados e threads | 1 | 01 (sequência cumulativa; conceitos retomados no texto) | Rastrear pronto, executando e bloqueado, com memória compartilhada entre threads. |
| 03 | `03-syscalls-protecao` | Syscalls e proteção | 1 | 02 (sequência cumulativa; conceitos retomados no texto) | Contrastar função comum, syscall permitida e acesso privilegiado negado. |
| 04 | `04-escalonamento-fcfs` | Escalonamento FCFS | 1 | 03 (sequência cumulativa; conceitos retomados no texto) | Calcular espera, resposta e conclusão com chegadas explícitas. |
| 05 | `05-round-robin-contexto` | Round Robin e contexto | 1 | 04 (sequência cumulativa; conceitos retomados no texto) | Variar quantum e custo de despacho preservando trabalho útil. |
| 06 | `06-ipc-bloqueio` | IPC e bloqueio | 1 | 05 (sequência cumulativa; conceitos retomados no texto) | Rastrear produtor e consumidor num pipe limitado. |
| 07 | `07-alocacao-ram` | Alocação de RAM | 2 | 06 (sequência cumulativa; conceitos retomados no texto) | Comparar first fit e best fit com fragmentação externa. |
| 08 | `08-paginacao-espacos` | Paginação e espaços | 2 | 07 (sequência cumulativa; conceitos retomados no texto) | Traduzir endereços e verificar presença e permissão por processo. |
| 09 | `09-substituicao-paginas` | Substituição de páginas | 2 | 08 (sequência cumulativa; conceitos retomados no texto) | Comparar FIFO e LRU e produzir a anomalia de Belady. |
| 10 | `10-swap-pressao` | Swap e pressão de memória | 2 | 09 (sequência cumulativa; conceitos retomados no texto) | Separar descarte de página limpa de swap e falha sem backing. |
| 11 | `11-arquivos-diretorios-permissoes` | Arquivos, diretórios e permissões | 3 | 10 (sequência cumulativa; conceitos retomados no texto) | Resolver caminho verificando busca em diretório e acesso ao arquivo. |
| 12 | `12-metadados-blocos` | Metadados e blocos | 3 | 11 (sequência cumulativa; conceitos retomados no texto) | Mapear deslocamentos para blocos e distinguir hard link de cópia. |
| 13 | `13-cache-paginas` | Cache de páginas do SO | 3 | 12 (sequência cumulativa; conceitos retomados no texto) | Rastrear leitura, escrita suja e writeback com HDD ou SSD. |
| 14 | `14-drivers-interrupcoes-dma` | Drivers, interrupções e DMA | 3 | 13 (sequência cumulativa; conceitos retomados no texto) | Separar ocupação de CPU, conclusão de I/O e retorno à execução. |
| 15 | `15-escrita-durabilidade` | Escrita e durabilidade | 3 | 14 (sequência cumulativa; conceitos retomados no texto) | Injetar queda entre buffer, dispositivo e sincronização. |
| 16 | `16-journal-recuperacao` | Journal e recuperação | 3 | 15 (sequência cumulativa; conceitos retomados no texto) | Comparar transação não confirmada e replay idempotente. |
| 17 | `17-copy-on-write` | Copy-on-write e publicação | 3 | 16 (sequência cumulativa; conceitos retomados no texto) | Alternar raiz somente após dados e metadados persistirem. |
| 18 | `18-loader-bibliotecas` | Loader e bibliotecas | 3 | 17 (sequência cumulativa; conceitos retomados no texto) | Construir mapeamentos e resolver uma biblioteca ausente. |
| 19 | `19-boot-servicos` | Boot e serviços | 3 | 18 (sequência cumulativa; conceitos retomados no texto) | Ordenar firmware, bootloader, kernel, init e dependências de serviços. |
| 20 | `20-vms-hipervisores` | VMs e hipervisores | 4 | 19 (sequência cumulativa; conceitos retomados no texto) | Comparar kernels convidados e falhas compartilhadas no host. |
| 21 | `21-vcpu-snapshots` | vCPU, memória e snapshots | 4 | 20 (sequência cumulativa; conceitos retomados no texto) | Calcular sobrealocação e distinguir snapshot local de backup. |
| 22 | `22-namespaces-container` | Namespaces e contêiner | 4 | 21 (sequência cumulativa; conceitos retomados no texto) | Comparar visão de PID do host e de contêineres sem trocar o kernel. |
| 23 | `23-cgroups-limites` | cgroups e limites | 4 | 22 (sequência cumulativa; conceitos retomados no texto) | Aplicar quota de CPU por período e teto de memória. |
| 24 | `24-capabilities-seccomp` | Capabilities e seccomp | 4 | 23 (sequência cumulativa; conceitos retomados no texto) | Combinar identidade, privilégio mínimo e filtro de syscalls. |
| 25 | `25-imagem-container` | Imagem e contêiner | 5 | 24 (sequência cumulativa; conceitos retomados no texto) | Reiniciar ou recriar instâncias e comparar camadas graváveis. |
| 26 | `26-build-registry` | Build e registry | 5 | 25 (sequência cumulativa; conceitos retomados no texto) | Rastrear invalidação de cache e distinguir tag de digest. |
| 27 | `27-volumes-bind-mounts` | Volumes e bind mounts | 5 | 26 (sequência cumulativa; conceitos retomados no texto) | Recriar contêiner com armazenamento externo e montagem read-only. |
| 28 | `28-processo-sinais` | Processo principal e sinais | 5 | 27 (sequência cumulativa; conceitos retomados no texto) | Variar encaminhamento, limpeza e timeout de encerramento. |
| 29 | `29-compose-local` | Compose local | 5 | 28 (sequência cumulativa; conceitos retomados no texto) | Comparar started e healthy e seguir dependências locais. |
| 30 | `30-cloud-responsabilidades` | De máquina local a cloud | 5 | 29 (sequência cumulativa; conceitos retomados no texto) | Distribuir responsabilidades conforme contrato de serviço. |
| 31 | `31-diagnostico-integrado` | Diagnóstico integrado | 5 | 30 (sequência cumulativa; conceitos retomados no texto) | Localizar gargalo e preservar dados ao recriar uma aplicação. |

## Fronteiras e pré-requisitos

Arquitetura explica hardware; este livro administra os mecanismos. Linking e objetos vêm de compilers; o capítulo de loader recapitula o contrato sem exigir execução real de compilador. Concorrência, sincronização avançada e transações ficam em prog_conc; rede de contêineres e diagnóstico de IP/portas em comp_net. Docker/Compose aqui são simulações locais, sem CLI ou execução no navegador. Cloud é ponte conceitual: o bloco completo está em dist_ops/Fase 5.

Ondas: 01–06 processos; 07–10 RAM; 11–19 arquivos, I/O e inicialização; 20–24 virtualização e isolamento; 25–31 ciclo local, cloud e síntese. Nenhum capítulo pode ser marcado concluído somente por existir no roteiro.
