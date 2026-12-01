# Montagem — SemáforoPet

Este guia mostra como ligar os três LEDs e o botão de partida no **Arduino Uno** de forma segura na protoboard.

> [!NOTE]
> O tutorial original inclui o arquivo Fritzing `Semaforo 1.0 - fitzing.fzz` e a placa `semaforo.brd` nos anexos do [Instructables](https://www.instructables.com/Sem%C3%A1foroPet/). Confira o `.fzz` caso queira verificar se o segundo pushbutton citado na lista de materiais está conectado ao pino `RESET` do Arduino.

## Ferramentas e alimentação

- Protoboard, cabos jumper e cabo USB para o Arduino Uno (`5 V`).

## Diagrama de ligações

```mermaid
flowchart LR
  UNO["Arduino Uno"]
  UNO -->|"D11"| R1["Resistor 220 Ω a 1 kΩ"] --> LV["LED Verde"] --> GND["GND comum"]
  UNO -->|"D12"| R2["Resistor 220 Ω a 1 kΩ"] --> LA["LED Amarelo"] --> GND
  UNO -->|"D13"| R3["Resistor 220 Ω a 1 kΩ"] --> LR["LED Vermelho"] --> GND
  V5["5 V do Arduino"] --> BTN["Botão de partida"] --> D4["Nó conectado ao pino D4"] --> RP["Resistor 10 kΩ (pull-down)"] --> GND
```

## Tabela de conexões (confirmada em `Semaforo.ino`)

| Pino no Arduino Uno | Componente | Ligação e polaridade | Observação |
| --- | --- | --- | --- |
| `D11` | LED Verde | Anodo (`+`) via resistor (`220 Ω` a `1 kΩ`) → catodo (`-`) no `GND` | `int verde = 11;` |
| `D12` | LED Amarelo | Anodo (`+`) via resistor (`220 Ω` a `1 kΩ`) → catodo (`-`) no `GND` | `int amarelo = 12;` |
| `D13` | LED Vermelho | Anodo (`+`) via resistor (`220 Ω` a `1 kΩ`) → catodo (`-`) no `GND` | `int vermelho = 13;` |
| `D4` | Botão de partida | Um lado do botão vai em `5V`; o outro lado vai em `D4` **e** ao `GND` através de um resistor de `10 kΩ` (pull-down) | `pinMode(4, INPUT);` |

## Passo a passo da montagem

1. **Posicione os 3 LEDs em sequência na protoboard** (Vermelho, Amarelo e Verde).
2. **Ligue o catodo (`-`, perna menor) de cada LED** ao barramento `GND` da protoboard.
3. **Ligue um resistor (`220 Ω` a `1 kΩ`) em série no anodo (`+`, perna maior)** de cada LED e conecte aos pinos `D11` (Verde), `D12` (Amarelo) e `D13` (Vermelho).
4. **Monte o botão de partida com pull-down:** encaixe o pushbutton atravessando a fenda central da protoboard; ligue um terminal ao `5V` e o outro terminal simultaneamente ao pino `D4` e a um resistor de `10 kΩ` ligado ao `GND`.
5. **Confira todas as ligações** antes de conectar o cabo USB ao Arduino Uno.

## Cuidados de segurança elétrica

- **Não omita os resistores dos LEDs** nem o **resistor de pull-down de `10 kΩ`** no pino `D4` — sem o pull-down, o pino `D4` fica flutuando e o semáforo pode disparar sozinho apenas por estática ao encostar no fio.
