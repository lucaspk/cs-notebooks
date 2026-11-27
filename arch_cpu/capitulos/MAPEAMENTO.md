# Mapeamento — Arquitetura de computadores

Fase curricular 2a — Máquina e execução. Fonte canônica de slugs; um fenômeno por capítulo.

| NN | Slug | Título curto | Bloco | Pré-requisito | Experimento / evidência |
| --- | --- | --- | --- | --- | --- |
| 01 | `01-bases-binario-hexadecimal` | Bases: binário e hexadecimal | Representação | DSA: índices, laços e custo; lógica da Fase 0 | Decompor uma palavra sem sinal em potências de dois e reagrupar os bits em hexadecimal. |
| 02 | `02-inteiros-complemento-dois` | Inteiros e complemento de dois | Representação | 01 (sequência cumulativa; termos recapitulados na página) | Interpretar o resultado de uma soma finita e distinguir carry de overflow com sinal. |
| 03 | `03-ponto-flutuante` | Ponto flutuante e arredondamento | Representação | 02 (sequência cumulativa; termos recapitulados na página) | Observar perda de precisão na conversão para float32 sem confundir arredondamento com overflow. |
| 04 | `04-bytes-endianness-alinhamento` | Bytes, endianness e alinhamento | Representação | 03 (sequência cumulativa; termos recapitulados na página) | Relacionar um valor de 32 bits aos bytes na memória e verificar alinhamento separado da endianness. |
| 05 | `05-portas-logicas-alu` | Portas lógicas e ALU | Lógica e execução | 04 (sequência cumulativa; termos recapitulados na página) | Construir o resultado de uma ALU por operações de bits e carry entre posições. |
| 06 | `06-registradores-clock` | Registradores e bordas de clock | Lógica e execução | 05 (sequência cumulativa; termos recapitulados na página) | Rastrear estado de um registrador com captura habilitada na borda do clock. |
| 07 | `07-ciclo-instrucao` | Ciclo buscar–decodificar–executar | Lógica e execução | 06 (sequência cumulativa; termos recapitulados na página) | Rastrear PC, instrução e registradores num ciclo de execução sequencial. |
| 08 | `08-isa-load-store` | ISA: registradores e load/store | Lógica e execução | 07 (sequência cumulativa; termos recapitulados na página) | Distinguir registradores e memória numa ISA load/store com endereços explícitos. |
| 09 | `09-desvios-lacos` | Desvios e laços | Lógica e execução | 08 (sequência cumulativa; termos recapitulados na página) | Explicar término e contagem de um laço a partir do desvio condicional. |
| 10 | `10-chamadas-pilha` | Chamadas, pilha e retornos | Lógica e execução | 09 (sequência cumulativa; termos recapitulados na página) | Preservar endereços de retorno em chamadas aninhadas e separar convenção de chamada de ISA. |
| 11 | `11-pipeline-dependencias` | Pipeline e dependências de dados | Pipeline e custo | 10 (sequência cumulativa; termos recapitulados na página) | Contar bolhas de uma dependência RAW sob um contrato explícito de forwarding. |
| 12 | `12-desvios-pipeline` | Desvios e penalidades no pipeline | Pipeline e custo | 11 (sequência cumulativa; termos recapitulados na página) | Estimar custo de desvios mal previstos separando frequência, erro e penalidade. |
| 13 | `13-ciclos-cpi-speedup` | Ciclos, CPI e tempo de execução | Pipeline e custo | 12 (sequência cumulativa; termos recapitulados na página) | Comparar tempo de execução usando instruções, CPI e frequência com unidades coerentes. |
| 14 | `14-hierarquia-latencia-banda` | Hierarquia: latência e banda | Memória e dispositivos | 13 (sequência cumulativa; termos recapitulados na página) | Separar latência por requisição de custo de transferência na hierarquia. |
| 15 | `15-ram-enderecos-conteudo` | RAM: endereço e conteúdo | Memória e dispositivos | 14 (sequência cumulativa; termos recapitulados na página) | Usar endereço como índice e preservar células não escritas de uma RAM didática. |
| 16 | `16-cache-mapeamento-localidade` | Cache: mapeamento e localidade | Memória e dispositivos | 15 (sequência cumulativa; termos recapitulados na página) | Decompor endereço em bloco, conjunto, tag e deslocamento para explicar hits por localidade. |
| 17 | `17-cache-associatividade-substituicao` | Cache: associatividade e substituição | Memória e dispositivos | 16 (sequência cumulativa; termos recapitulados na página) | Comparar conflitos e vítimas de cache com associatividade, LRU e FIFO. |
| 18 | `18-cache-escrita` | Políticas de escrita da cache | Memória e dispositivos | 17 (sequência cumulativa; termos recapitulados na página) | Rastrear dirty bits e tráfego de escrita sob write-back/through e write-allocate. |
| 19 | `19-hdd-busca-rotacao` | HDD: busca e rotação | Memória e dispositivos | 18 (sequência cumulativa; termos recapitulados na página) | Separar busca mecânica, rotação média e transferência numa sequência de leituras HDD. |
| 20 | `20-ssd-paginas-blocos` | SSD: páginas, blocos e amplificação | Memória e dispositivos | 19 (sequência cumulativa; termos recapitulados na página) | Observar atualização fora do lugar e cópia de páginas vivas na coleta de lixo de uma flash didática. |
| 21 | `21-barramentos-controladores` | Barramentos e controladores | Memória e dispositivos | 20 (sequência cumulativa; termos recapitulados na página) | Calcular ocupação serial de um barramento com custo fixo de transação e banda. |
| 22 | `22-polling-interrupcoes-dma` | Polling, interrupções e DMA | Memória e dispositivos | 21 (sequência cumulativa; termos recapitulados na página) | Separar espera de conclusão e trabalho da CPU em polling, interrupção e DMA. |
| 23 | `23-mmu-paginas-protecao` | MMU: páginas e proteção | Proteção e virtualização | 22 (sequência cumulativa; termos recapitulados na página) | Traduzir endereço virtual por página e distinguir ausência de página de violação de permissão. |
| 24 | `24-tlb-falta-pagina` | TLB miss e falta de página | Proteção e virtualização | 23 (sequência cumulativa; termos recapitulados na página) | Separar um TLB miss de uma falta de página usando traduções residentes e ausentes. |
| 25 | `25-privilegio-excecoes` | Privilégio, exceções e syscalls | Proteção e virtualização | 24 (sequência cumulativa; termos recapitulados na página) | Classificar entrada no kernel e distinguir chamada comum, syscall, exceção e interrupção. |
| 26 | `26-boot-firmware` | Boot: firmware ao kernel | Proteção e virtualização | 25 (sequência cumulativa; termos recapitulados na página) | Ordenar as responsabilidades do boot sem confundir carregamento de kernel e de aplicativo. |
| 27 | `27-multicore-amdahl` | Multicore e lei de Amdahl | Paralelismo e síntese | 26 (sequência cumulativa; termos recapitulados na página) | Calcular limite de aceleração por múltiplos núcleos e separar paralelismo de interleaving. |
| 28 | `28-simd-vetorizacao` | SIMD e caudas vetoriais | Paralelismo e síntese | 27 (sequência cumulativa; termos recapitulados na página) | Rastrear grupos de lanes SIMD e tratar a cauda sem inventar elementos. |
| 29 | `29-coerencia-memoria` | Coerência de caches e ordenação | Paralelismo e síntese | 28 (sequência cumulativa; termos recapitulados na página) | Preservar coerência de uma linha compartilhada sem inferir ordenação global de memória. |
| 30 | `30-virtualizacao-traducao-aninhada` | Virtualização e tradução aninhada | Paralelismo e síntese | 29 (sequência cumulativa; termos recapitulados na página) | Traduzir GVA→GPA→HPA e separar virtualização, memória virtual e emulação. |

## Ondas e ligações

- Onda 1: 01–10 — representação, caminho de dados e ISA didática.
- Onda 2: 11–22 — pipeline, custos, memória e dispositivos.
- Onda 3: 23–30 — proteção, boot, paralelismo e virtualização.
- O hardware de MMU/TLB e privilégio habilita políticas de memória e syscalls em os_kern; firmware habilita a sequência de boot.
- Convenção de chamada didática não é ABI universal; compilers retoma geração de código e linking.
- Coerência de uma linha não garante ordenação entre endereços; aprofundamento em prog_conc.
- Docker/contêineres são mecanismos de SO; este livro termina na base de CPU/memória para VMs.

Planejamento não equivale a publicação: o índice só habilita capítulos revisados com status ready.
