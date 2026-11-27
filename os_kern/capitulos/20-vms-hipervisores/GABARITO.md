# Gabarito — VMs e hipervisores

## Pré-teste

Não. Eles compartilham o kernel do ambiente Linux que executa os processos; uma camada de VM pode existir no produto usado, mas é outra fronteira.

## Exemplo trabalhado

O host fornece recursos físicos e a infraestrutura comum necessária aos dois convidados; separação de kernels não remove dependência física.

## Previsão

Em VM A fica indisponível e B permanece ativa; em contêiner não há kernel convidadoA, logo a falha é não aplicável e nenhuma aplicação é derrubada por essa opção.

## Comparação

Todos dependem do host, mas outras fronteiras diferem. O teste só trata uma dependência comum, não equaliza segurança, isolamento ou custos.

## Transferência

A VM tem kernel convidado frente ao hipervisor; os contêineres compartilham esse kernel convidado entre si. Host/hipervisor e convidado constituem dependências distintas.

## Checkpoint

Falha de appA é local; falha do host é comum. Em VM, kernel convidadoA também é local no modelo. Identificar fronteira, não afirmar garantia absoluta para plataforma real.

## Múltipla escolha e justificativa dupla

Correta: B.

- A: Contradiz a arquitetura dos processos isolados.
- B: Distingue as fronteiras sem prometer segurança absoluta.
- C: vCPU pode ser multiplexada.
- D: Hardware do host continua sendo dependência.

mc-why-yes: relacionar a regra aos dados, conforme a justificativa correta. mc-why-not: rejeitar as outras três com as razões específicas acima.

## Limites

Modelo lógico de disponibilidade com falhas binárias, sem emulação de CPU, contenção, escapes ou redundância. Tipo1/2 é classificação didática; produtos híbridos exigem examinar arquitetura. Nenhuma VM real é criada.

## Critérios

Completa: mostra estado inicial, regra de transição, resultado e hipótese necessária; distingue observação da simulação de garantia real. Parcial: conclusão correta sem rastro ou hipótese. Revisar: viola uma pré-condição ou confunde mecanismos distintos. Previsão inicial divergente pode ser revista na comparação, com evidência explícita.
