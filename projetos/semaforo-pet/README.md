# SemáforoPet

Monte um simulador simples de semáforo veicular desenvolvido pelo **EletroPET** com **Arduino Uno**, **3 LEDs** (verde, amarelo e vermelho) e **botão de partida** com resistor pull-down — ótimo projeto introdutório para praticar saídas digitais, entrada com botão e temporização.

| Informação | Detalhe |
| --- | --- |
| Plataforma | Arduino Uno R3 |
| Nível sugerido | Iniciante (primeiro projeto com Arduino) |
| Demonstração em vídeo | [YouTube — SemáforoPet em funcionamento](https://www.youtube.com/watch?v=QE1rujrT32k) |
| Firmware neste repositório | [firmware/Semaforo/Semaforo.ino](firmware/Semaforo/Semaforo.ino) |
| Tutorial no Instructables | [Instructables — SemáforoPet](https://www.instructables.com/Sem%C3%A1foroPet/) |
| Estado neste acervo | Em elaboração; revisão pendente · Validação técnica: Não verificado |

## O que você vai precisar

- **1× Arduino Uno R3** + cabo USB / fonte 5 V
- **3× LEDs de 5 mm** (1 verde, 1 amarelo e 1 vermelho)
- **3× Resistores limitadores** para os LEDs (`220 Ω` a `1 kΩ` — ver observação abaixo)
- **1× Botão tátil (*pushbutton*)** (o tutorial lista 2 unidades, mas o código lê apenas 1 botão no pino `4`) + **1× Resistor de `10 kΩ`** (pull-down)
- Protoboard, jumpers e, opcionalmente, PCB (`semaforo.brd`)

Veja a lista completa em [materiais.csv](materiais.csv).

## Passo a passo para replicar

1. **Separe os componentes:** confira LEDs, resistores e botão em [materiais.csv](materiais.csv).
2. **Monte o circuito na protoboard:** ligue os LEDs nos pinos `11`, `12` e `13` e o botão com pull-down de `10 kΩ` no pino `4` seguindo [docs/montagem.md](docs/montagem.md).
3. **Grave o código `Semaforo.ino`:** abra [firmware/Semaforo/Semaforo.ino](firmware/Semaforo/Semaforo.ino) e envie para o Arduino Uno sem necessidade de bibliotecas extras seguindo [docs/software.md](docs/software.md).
4. **Teste o ciclo:** pressione o botão de início e valide os tempos de `4 s`, `1 s` e `3 s` em [docs/testes.md](docs/testes.md).

## Como funciona na prática

1. Ao energizar o Arduino, todos os LEDs ficam apagados até que você aperte o botão ligado ao pino `4`.
2. Após o primeiro clique, o semáforo entra em ciclo contínuo:
   - **Verde (`11`)** aceso por `4` segundos (`4000` ms);
   - **Amarelo (`12`)** aceso por `1` segundo (`1000` ms);
   - **Vermelho (`13`)** aceso por `3` segundos (`3000` ms).
3. Para parar e voltar a aguardar o botão, aperte o botão `RESET` do Arduino.

## Dicas e pontos de atenção

> [!TIP]
> **Correção importante em relação ao texto do Instructables:** na explicação escrita do tutorial, o texto inverteu por engano os modos dos pinos (escrevendo `13..11` como `INPUT` e `4` como `OUTPUT`). O arquivo [firmware/Semaforo/Semaforo.ino](firmware/Semaforo/Semaforo.ino) já está **correto** (`11..13` como `OUTPUT` e `4` como `INPUT`).

- **Valores dos resistores dos LEDs:** o texto do tutorial lista `1 kΩ` enquanto uma foto anexada mostra `220 Ω`; ambos protegem os LEDs em 5 V (`220 Ω` a `330 Ω` deixa os LEDs mais brilhantes; `1 kΩ` deixa mais suaves).

## Referências e transparência

- [Inventário de anexos e arquivos PCB](docs/inventario.md)
- [Créditos, fontes e situação de licenças](CREDITOS.md)

> [!NOTE]
> Validação técnica atual: **Não verificado** neste repositório até o registro dos ensaios na bancada em [docs/testes.md](docs/testes.md).

[Voltar ao catálogo](../../README.md)
