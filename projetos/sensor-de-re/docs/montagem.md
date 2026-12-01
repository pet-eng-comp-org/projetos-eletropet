# Montagem — Sensor de ré

Este guia mostra exatamente onde ligar cada pino do **Display LCD 16×2**, do **HC-SR04**, do **buzzer** e dos **4 LEDs** no **Arduino Uno**.

> [!NOTE]
> Você também pode abrir a imagem [`Esquematico_SensorPET.jpg`](https://github.com/BellaGratts/SensorDeRe/blob/main/Esquematico_SensorPET.jpg) no repositório original ou inspecionar a montagem interativa no [Tinkercad](https://www.tinkercad.com/things/aId6H0RIsX6).

## Ferramentas e alimentação

- Protoboard, cabos jumper, cabo USB para Arduino Uno e multímetro.
- Alimentação: `5 V` via porta USB do Arduino Uno (todos os módulos deste projeto trabalham nativamente em 5 V).

## Tabela de conexões (confirmada em `Código_SensorPET.ino`)

| Pino no Arduino Uno | Componente | Pino no módulo / componente | Função |
| --- | --- | --- | --- |
| `D2` | LCD 16×2 | `RS` | Seleção de registro |
| `D3` | LCD 16×2 | `E` | Enable |
| `D4` | LCD 16×2 | `D4` | Dados 4 bits |
| `D5` | LCD 16×2 | `D5` | Dados 4 bits |
| `D6` | LCD 16×2 | `D6` | Dados 4 bits |
| `D7` | LCD 16×2 | `D7` | Dados 4 bits |
| `D8` | HC-SR04 | `ECHO` | Retorno do pulso ultrassônico |
| `D9` | HC-SR04 | `TRIG` | Disparo do pulso ultrassônico |
| `D10` | Piezo buzzer | Terminal positivo (`+`) | Saída de áudio (`tone`) — confirmar resistor em série em `Esquematico_SensorPET.jpg` |
| `A0` | LED Azul (`75..100` cm) | Anodo (`+`) via resistor `330 Ω` | Indicador de distância longa |
| `A1` | LED Verde (`50..74` cm) | Anodo (`+`) via resistor `330 Ω` | Indicador de distância média-longa |
| `A2` | LED Amarelo (`25..49` cm) | Anodo (`+`) via resistor `330 Ω` | Indicador de atenção |
| `A3` | LED Vermelho (`0..24` cm) | Anodo (`+`) via resistor `330 Ω` | Indicador de proximidade crítica |
| `5V` e `GND` | HC-SR04, LCD, potenciômetro e catodos | `VCC`/`GND`/`V0`/`RW`/`A`/`K` | Conferir `RW` no `GND`, potenciômetro no `V0` (contraste) e resistor `220 Ω` no backlight (`A`) |

## Passo a passo da montagem

1. **Distribua `5V` e `GND`** nos barramentos laterais da protoboard.
2. **Monte o LCD 16×2:** encaixe o display na protoboard, ligue `VSS` e `RW` ao `GND`, `VDD` ao `5V`, `V0` ao pino central do potenciômetro (extremos em `5V` e `GND`), o backlight (`A` via resistor `220 Ω` ao `5V` e `K` ao `GND`), e os 6 pinos de controle/dados em `D2`–`D7` conforme a tabela.
3. **Instale o HC-SR04:** aponte os transdutores para uma área livre e conecte `VCC` → `5V`, `GND` → `GND`, `TRIG` → `D9` e `ECHO` → `D8`.
4. **Instale os 4 LEDs em fila:** ligue os catodos (`-`) ao `GND` e cada anodo (`+`) através de um resistor de `330 Ω` aos pinos `A0` (Azul), `A1` (Verde), `A2` (Amarelo) e `A3` (Vermelho). (No Arduino Uno, os pinos analógicos `A0`–`A3` funcionam normalmente como saídas digitais.)
5. **Instale o buzzer:** conecte o negativo ao `GND` e o positivo ao pino `D10` (conferindo em `Esquematico_SensorPET.jpg` o resistor em série).
6. **Confira tudo antes de conectar o USB:** garanta que o potenciômetro não esteja fechando curto entre `5V` e `GND`.
