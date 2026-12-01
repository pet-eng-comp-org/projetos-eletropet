# Montagem — Jogo Genius com Arduino

Este guia reúne o que já está confirmado sobre a ligação física do **Jogo Genius** e mostra como obter o mapa completo de pinos no arquivo Fritzing original antes de ligar a placa.

> [!NOTE]
> O esquema completo está no arquivo **`Genius-PCB-SCHEMATIC-BREADBOARD.fzz`** (junto com as imagens `montagem-BREADBOARD.png`, `montagem-SCHEMATIC.png` e `montagem-PCB.png`) nos Passos 2 e 7 do [tutorial no Instructables](https://www.instructables.com/Jogo-Genius-Com-Arduino/). Como o download direto sem login retorna bloqueio do CloudFront, abra a página logado no Instructables para baixar o `.fzz` e conferir cada pino dos LEDs, botões de cor e buzzer.

## Ferramentas e alimentação

- Protoboard, jumpers, cabo USB para Arduino Uno e multímetro.
- Alimentação: `5 V` via USB ou fonte externa compatível com o Arduino Uno.

## Diagrama de blocos

```mermaid
flowchart LR
  UNO["Arduino Uno (5 V e GND comum)"]
  UNO <-->|"D12 (confirmado)"| BF["Botão Dificuldade Fácil"]
  UNO <-->|"D7 (confirmado)"| BD["Botão Dificuldade Difícil"]
  UNO -->|"4 pinos a confirmar no .fzz"| LEDS["4x LEDs + 4x Resistores 330 Ω"]
  UNO <-->|"4 pinos a confirmar no .fzz"| BC["4x Botões das cores"]
  UNO -->|"Pino a confirmar no .fzz"| BUZ["Buzzer + Resistor 1 kΩ"]
```

## Conexões confirmadas e pendências do esquema

| Componente | Pino no Arduino Uno | Status / Observação |
| --- | --- | --- |
| Botão **Dificuldade Fácil** | `D12` | Confirmado no Passo 8 do tutorial; conferir no `.fzz` se usa `INPUT_PULLUP` ou resistor externo |
| Botão **Dificuldade Difícil** | `D7` | Confirmado no Passo 8 do tutorial; conferir no `.fzz` se usa `INPUT_PULLUP` ou resistor externo |
| **4 LEDs** coloridos + **4 resistores de 330 Ω** | *A confirmar no `.fzz`* | Ligue sempre 1 resistor de `330 Ω` em série com cada LED, atentando para a polaridade (perna maior = anodo `+`) |
| **4 botões** das cores | *A confirmar no `.fzz`* | Conferir pinos e ligação (pull-up interno ou resistor externo) |
| **1 Buzzer** + **1 resistor de 1 kΩ** | *A confirmar no `.fzz`* | Conferir pino digital/PWM e papel do resistor de `1 kΩ` no esquema |
| `5V` e `GND` | `5V` / `GND` | Referência comum para botões, catodos dos LEDs e buzzer |

## Passo a passo da montagem

1. **Baixe e abra `Genius-PCB-SCHEMATIC-BREADBOARD.fzz` no Fritzing** (ou visualize `montagem-BREADBOARD.png` / `montagem-SCHEMATIC.png` no tutorial) para anotar os pinos exatos de cada cor e do buzzer.
2. **Posicione os 4 LEDs e os 6 botões na protoboard** mantendo cada botão alinhado à sua cor correspondente para facilitar a jogabilidade.
3. **Instale os resistores de `330 Ω`** em série com cada um dos 4 LEDs e o resistor de `1 kΩ` conforme o esquemático.
4. **Ligue os botões de dificuldade** aos pinos `D12` (Fácil) e `D7` (Difícil) e os demais fios seguindo o `.fzz`.
5. **Confira polaridade dos LEDs e ausência de curto entre `5V` e `GND`** antes de conectar o cabo USB ao Arduino.
6. **Opcional — PCB:** o mesmo arquivo `.fzz` contém a aba de layout da PCB (`montagem-PCB.png`) caso queira fabricar a placa definitiva.

## Cuidados de segurança elétrica

- Nunca ligue os LEDs diretamente nos pinos do Arduino Uno sem os resistores de `330 Ω`.
- Verifique se o buzzer não excede a corrente segura do pino do ATmega328P (`<= 20 mA` recomendado), mantendo o resistor/ligação prevista no esquema.
