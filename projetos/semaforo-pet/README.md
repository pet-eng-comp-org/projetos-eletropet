# SemáforoPet

Simulador de semáforo veicular baseado em Arduino Uno R3, com três LEDs (verde, amarelo e vermelho) e acionamento inicial por botão tátil com trava lógica contínua.

| Campo | Estado |
| --- | --- |
| Documentação | Em elaboração; revisão pendente |
| Validação técnica | Não verificado |
| Responsável atual | A definir pelo EletroPET |
| Preparação documental | 01/12/2026 |
| Plataforma | Arduino Uno R3 |
| Fontes locais de firmware/CAD | Ainda não importadas |

## Navegação

- [Materiais](materiais.csv)
- [Montagem e pinagem](docs/montagem.md)
- [Software e divergências do texto](docs/software.md)
- [Plano e registro de testes](docs/testes.md)
- [Inventário de arquivos e pendências](docs/inventario.md)
- [Créditos e fontes](CREDITOS.md)

## Funcionamento identificado

Pela leitura direta de `Semaforo.ino` em [`aandrelouis/SemaforoPet`](https://github.com/aandrelouis/SemaforoPet):

1. Os pinos `11` (`verde`), `12` (`amarelo`) e `13` (`vermelho`) são configurados como saída (`OUTPUT`), e o pino `4` é configurado como entrada (`INPUT`) para o botão de partida.
2. Enquanto o botão em `4` não for pressionado (`HIGH`) e `modo == 0`, o semáforo permanece apagado.
3. Após o primeiro acionamento do botão em `4`, o ciclo executa continuamente (`modo = 1`):
   - Verde aceso por `4000` ms;
   - Amarelo aceso por `1000` ms;
   - Vermelho aceso por `3000` ms.

Não houve compilação nem teste em hardware físico nesta etapa.

## Limitações e divergências identificadas por leitura

- **Inversão na explicação textual do tutorial:** o Passo 4 do tutorial no Instructables descreve por engano "pinos de 13 a 11 como INPUT e o pino 4 como OUTPUT", porém o código real (`Semaforo.ino`) faz o oposto e correto (`11`, `12` e `13` como `OUTPUT`; `4` como `INPUT`).
- **Quantidade de botões e valores de resistores:** o Passo 1 lista `2 Push Button`, `3 Resistências de 1k ohms` e `1 Resistencia de 10k ohms` (além de uma foto nomeada `Resistor 220R.jpg`), enquanto `Semaforo.ino` lê apenas um botão no pino `4` (com pull-down). Conferir em `Semaforo 1.0 - fitzing.fzz` e `semaforo.brd` se o segundo botão é reset físico ou reserva na PCB.
- **Ciclo irreversível após partida:** uma vez `modo = 1`, o ciclo só interrompe com reset físico do Arduino.

## Pendências prioritárias

- [ ] Confirmar licença de `aandrelouis/SemaforoPet` e do tutorial antes de incorporar `Semaforo.ino`, `.fzz` e `.brd`.
- [ ] Inspecionar `Semaforo 1.0 - fitzing.fzz` e `semaforo.brd` para confirmar o papel do segundo botão e os valores exatos dos resistores dos LEDs.
- [ ] Compilar e validar em bancada registrando resultados em [testes](docs/testes.md).

[Voltar ao catálogo](../../README.md)
