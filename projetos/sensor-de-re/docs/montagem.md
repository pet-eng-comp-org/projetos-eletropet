# Montagem — Sensor de ré

Estado: **em elaboração; pinagem lógica extraída do firmware, aguardando conferência detalhada de `Esquematico_SensorPET.jpg` para resistores, potenciômetro e backlight do LCD**.

## Referências

- Tutorial original: [Sensor De Ré](https://www.instructables.com/Sensor-De-R%C3%A9/).
- Esquema citado no repositório original: `Esquematico_SensorPET.jpg` em [`BellaGratts/SensorDeRe`](https://github.com/BellaGratts/SensorDeRe) e simulação no [Tinkercad](https://www.tinkercad.com/things/aId6H0RIsX6).

## Conexões identificadas pelo firmware (`Código_SensorPET.ino`)

| Origem (Arduino Uno) | Destino | Função / Sinal | Evidência e observação |
| --- | --- | --- | --- |
| `D2` | LCD 16×2 (`RS`) | Seleção de registro | `LiquidCrystal lcd(2, 3, 4, 5, 6, 7);` |
| `D3` | LCD 16×2 (`E`) | Enable | Mesmo construtor `LiquidCrystal` |
| `D4` | LCD 16×2 (`D4`) | Barramento de dados (4 bits) | Mesmo construtor `LiquidCrystal` |
| `D5` | LCD 16×2 (`D5`) | Barramento de dados (4 bits) | Mesmo construtor `LiquidCrystal` |
| `D6` | LCD 16×2 (`D6`) | Barramento de dados (4 bits) | Mesmo construtor `LiquidCrystal` |
| `D7` | LCD 16×2 (`D7`) | Barramento de dados (4 bits) | Mesmo construtor `LiquidCrystal` |
| `D8` | HC-SR04 (`ECHO`) | Entrada de eco (`INPUT`) | `#define echo 8` |
| `D9` | HC-SR04 (`TRIG`) | Disparo do pulso (`OUTPUT`) | `#define gatilho 9` |
| `D10` | Piezo buzzer (`+`) | Saída PWM/tom (`tone`) | `#define buz 10` (confirmar resistor em série no esquema) |
| `A0` | LED Azul (`75..100` cm) | Saída digital (`OUTPUT`) | `#define LedAzul A0` (via resistor limitador) |
| `A1` | LED Verde (`50..74` cm) | Saída digital (`OUTPUT`) | `#define LedVerde A1` (via resistor limitador) |
| `A2` | LED Amarelo (`25..49` cm) | Saída digital (`OUTPUT`) | `#define LedAmarelo A2` (via resistor limitador) |
| `A3` | LED Vermelho (`0..24` cm) | Saída digital (`OUTPUT`) | `#define LedVermelho A3` (via resistor limitador) |
| `5V` / `GND` | HC-SR04, LCD, potenciômetro (`V0`) e catodos | Alimentação e terra comum | Confirmar resistor do backlight (`220 Ω`) e pino `RW` do LCD ligado ao `GND` em `Esquematico_SensorPET.jpg` |

## Cuidados de segurança elétrica

1. **Compatibilidade 5 V:** todos os componentes listados (Arduino Uno, HC-SR04 e LCD 16×2 padrão HD44780) operam em **5 V**, dispensando conversão de nível lógico neste arranjo.
2. **Limitação de corrente em LEDs, backlight e buzzer:** conferir antes de energizar que cada LED possui resistor limitador (330 Ω), que o backlight do LCD (pinos `A`/`K`) possui resistor limitador (220 Ω) e que o pino `RW` do LCD está ligado ao `GND`.
3. **Potenciômetro de contraste (`V0`):** evitar curto-circuito entre `5V` e `GND` ao ligar os terminais extremos do potenciômetro na protoboard.

## Roteiro para concluir a montagem documentada

1. Inspecionar `Esquematico_SensorPET.jpg` (após confirmação de licença/importação para `hardware/esquemas/`) e confirmar a alocação exata dos cinco resistores de 330 Ω e do resistor de 220 Ω.
2. Montar em protoboard com fonte/USB desligada, conferir ligações e executar os testes em [testes](testes.md).
