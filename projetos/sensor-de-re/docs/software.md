# Software — Sensor de ré

## Fonte consultada

- [`Código_SensorPET.ino`](https://github.com/BellaGratts/SensorDeRe/blob/main/Código_SensorPET.ino) em [`BellaGratts/SensorDeRe`](https://github.com/BellaGratts/SensorDeRe) (commit `3fbbb2fd422f0fab76652ea0a870857b2aa22971`, blob SHA `d4b431e2947fbee61d09805f718ce77673bcb474`).

O código não foi incorporado para `firmware/` nesta etapa.

## Dependências identificadas

| Biblioteca | Finalidade | Versão validada |
| --- | --- | --- |
| `LiquidCrystal.h` | Controle do display LCD 16×2 em modo 4 bits | Biblioteca padrão da Arduino IDE (versão do core AVR pendente) |

## Parâmetros e lógica identificados

- **Serial:** `9600` baud (inicializada em `setup()`, sem impressões no `loop()`).
- **Leitura ultrassônica:** gera pulso `HIGH` por `10` ms em `gatilho` (pino `9`), lê duração em `echo` (pino `8`) com `pulseIn(echo, HIGH)` e calcula `cm = tempo / 29.4 / 2`.
- **Faixas de acionamento dos LEDs (`ligarLED(int cm)`):**
  - `75..100` cm: LED Azul (`A0`)
  - `50..74` cm: LED Verde (`A1`)
  - `25..49` cm: LED Amarelo (`A2`)
  - `0..24` cm: LED Vermelho (`A3`)
  - Fora da faixa `0..100` cm: todos apagados
- **Buzzer:** quando `cm < 100`, calcula `re = (cm - 100) * -25` (variando de `0` Hz em 100 cm até `2500` Hz em 0 cm), mas a chamada `//tone(buz,re,500);` está comentada no arquivo original; quando `cm >= 100`, chama `noTone(buz)`.
- **Display LCD:** escreve na coluna `5`, linha `0` o valor `float cm` seguido de `"Cm"`.

## Observações de manutenção para futura importação

1. Avaliar com a comissão se a linha `//tone(buz,re,500);` deve ser reativada na futura cópia mantida pelo EletroPET.
2. Ajustar o pulso de disparo do HC-SR04 para `delayMicroseconds(10)` (padrão do datasheet) e adicionar timeout em `pulseIn`.
3. Formatar a linha do LCD (limpeza de caracteres residuais) para evitar dígitos sobrando quando a distância diminui.
4. Usar nome de pasta/arquivo compatível com as regras do sketch Arduino e sem acentuação caso seja migrado para `firmware/sensor_de_re/sensor_de_re.ino`.

## Roteiro de preparação — ainda não executado

1. Definir licença e política de manutenção em relação a `BellaGratts/SensorDeRe`.
2. Instalar Arduino IDE/CLI e registrar a versão do core `arduino:avr` e da biblioteca `LiquidCrystal`.
3. Compilar para Arduino Uno (`arduino:avr:uno`), gravar e executar [testes](testes.md).
