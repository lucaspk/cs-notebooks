# Arquitetura de computadores — playground

Fase curricular **2a — Máquina e execução**. **30/30 capítulos implementados e publicados**, com modelos, laboratórios manipuláveis, exercícios e gabaritos. A revisão integrada da Fase 2 pertence ao coordenador; esta entrega não declara concluídos os livros `compilers` e `os_kern`.

## Objetivo e pré-requisitos

Explicar como dados e instruções se tornam mudanças de estado, e como representação, dependências, hierarquia, proteção e paralelismo afetam comportamento e custo. O aluno deve conseguir prever uma execução pequena, justificar uma diferença e apontar uma hipótese que limita a conclusão.

Pré-requisitos recomendados: índices, sequências, laços e contagem de operações de `dsa`; potências e lógica da Fase 0; contratos e casos extremos de `vv_eng`. Não é necessário já conhecer assembly, eletrônica, SO ou uma arquitetura comercial. Os termos usados em cada experimento são apresentados na própria página antes da previsão.

O [MAPEAMENTO](capitulos/MAPEAMENTO.md) contém os 30 slugs canônicos, objetivos, dependências e experimentos. O [sumário](index.html) abre os capítulos em ordem.

## Ondas e cobertura

| Onda | Capítulos | Evidência de aprendizagem |
| --- | --- | --- |
|1 — Representação e execução|01–10|Decompor binário/hexadecimal; interpretar complemento de dois, carry/overflow e float32; ordenar bytes e alinhar; somar com portas/carry; capturar registradores; rastrear PC, load/store, desvios, chamadas e recursão.|
|2 — Custos, memória e dispositivos|11–22|Explicar bolhas e forwarding; distinguir CPI, tempo, latência e banda; ler/escrever RAM; decompor endereços de cache, comparar LRU/FIFO e políticas de escrita; modelar busca/rotação HDD, páginas/blocos SSD, barramento e CPU versus DMA.|
|3 — Proteção, paralelismo e virtualização|23–30|Traduzir páginas e checar permissões; separar TLB miss e page fault; classificar syscall/exceção/interrupção; ordenar boot; aplicar Amdahl e SIMD; preservar coerência de uma linha; compor GVA→GPA→HPA.|

O capítulo 01 é a referência inicial de autoria. Cada unidade tem um objetivo pequeno, exemplo trabalhado, previsão, comparação controlada, escolha com justificativa dupla, transferência, checkpoint e limites. As alternativas corretas variam de posição; o gabarito permanece fechado ao final da página.

## Contratos dos laboratórios

- **Representação:** palavras inteiras de até 16 bits, valores de 32 bits decompostos em bytes de 8 bits com ordem declarada e conversão real de Number para float32 via DataView. O erro float32 é relativo ao Number de entrada, que já pode aproximar o decimal original.
- **ISA textual didática:** quatro registradores e memória de células inteiras, instruções de uma célula, até 64 passos e 16 retornos empilhados. CALL/RET preservam endereços; não existe ABI universal nem salvamento automático de locais. Há exemplo recursivo concreto, mas fatoriais com estado por nível exigiriam frames de dados não implementados.
- **Pipeline:** modelo distinto da ISA executável, com ADD de três registradores e LD abstrata. IF/ID/EX/MEM/WB, emissão única, in-order, memória de dados e instruções separadas, WB visível à ID no mesmo ciclo. ADD encaminha EX→EX; carga chega após MEM e deixa uma bolha no uso imediato. Sem forwarding, a consumidora aguarda WB. Não calcula valores nem modela hardware comercial.
- **Memória e dispositivos:** caches começam vazias; traços limitados; a cache de escrita tem uma linha e não faz flush final. HDD usa busca linear e rotação média fictícias. Flash usa dois blocos com reserva e coleta de versões vivas; não implementa wear leveling, ECC ou garantias sob perda de energia. Página flash, página virtual e bloco de cache são conceitos diferentes.
- **I/O:** os contadores separam ciclos de CPU de conclusão do dispositivo; a tabela não é um escalonamento completo de duração total. DMA ainda consome recursos e configuração.
- **Proteção e virtualização:** tabelas simples; faltas não são resolvidas automaticamente. TLB miss não implica swap. Tradução aninhada e custo configurável de interceptação são modelos, sem executar VM ou emular ISA.
- **Paralelismo:** Amdahl usa trabalho fixo e overhead zero; SIMD agrupa operações independentes e trata cauda; MSI serializa eventos de uma linha. Coerência não garante ordenação de todos os endereços ou atomicidade de uma operação composta.

Os números de latência, banda e overhead são parâmetros didáticos, não especificações ou benchmarks. Os exemplos funcionam como site estático, sem servidor, conta de nuvem ou recursos pagos.

## Validação local —2026-11-26

Comando executado pelo agente:

```sh
node --test arch_cpu/lib/*.test.js arch_cpu/capitulos/*/model.test.js
```

**31 testes verdes.** Incluem todos os padrões até 12 bits; pares de inteiros de 2 a 8 bits contra BigInt; limites float32; reconstrução de bytes; ALU4 bits; registrador; execução, laços e recursão; pipeline contra agenda independente de disponibilidade; cache contra filas de blocos; GC flash; MMU/TLB; coerência contra histórico serial; SIMD para comprimentos 0..64 e larguras 1..16; tradução aninhada por composição aritmética.

Os 30 adaptadores/apps são carregados como scripts clássicos numa VM Node sem `require` global; todos os defaults produzem tabelas de três colunas. Finalização e manutenção verificam HTML estático, caminhos, rótulos, metadados e gabaritos. Gabarito único, fechado, após limites e antes da navegação final; manutenção idempotente.

Por preferência do usuário, não foram feitos testes reais de navegador, inspeção visual, execução real em `file://` ou deploy em Pages. A validação estática/VM não garante esses resultados visuais e ambientais.

## Aceite de autoria e ligações

| Critério | Evidência |
| --- | --- |
|Cobertura obrigatória|30 páginas e 30 gabaritos; RAM, HDD e SSD têm unidades explícitas; lógica/CPU precedem pipeline; privilégios/MMU precedem virtualização.|
|Qualidade pedagógica|Termos e exemplo antes de previsão; exercícios específicos e comparação com variável controlada; erros plausíveis e razões por alternativa; limites por mecanismo.|
|Modelos e publicação|31 testes, validação estática, índices e navegação, scripts browser/Node, gabarito sincronizado e manutenção idempotente.|
|Limites conscientes|ISA/pipeline separados; stack de retornos sem frame completo; flash sem endurance física; MSI monolinha; nenhum benchmark ou garantia universal de hardware.|

`compilers` retoma AST/IR, geração de código, convenções de chamada, objetos, símbolos e linking. `os_kern` usa a base de MMU, privilégio, boot e I/O para apresentar processos, políticas de memória, arquivos, persistência, drivers, hipervisores e contêineres. `prog_conc` aprofunda interleavings, atomicidade e ordenação; `perf_eng` retomará medição, hierarquia e gargalos. Os links curriculares não exigem que o aluno adivinhe um mecanismo ainda não apresentado.
