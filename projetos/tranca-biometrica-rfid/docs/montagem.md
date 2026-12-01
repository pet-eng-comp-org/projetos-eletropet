# Montagem — Tranca elétrica com biometria e RFID

Este guia detalha todas as ligações entre o **Arduino Nano**, o **sensor biométrico FPM10A**, o **leitor RFID MFRC522**, o **display OLED I2C**, os **LEDs** e o **relé do fecho elétrico HDL**.

![Esquemático na protoboard — Tranca elétrica com biometria e RFID](../hardware/esquemas/Esquematico_PET_Tranca_bb.png)

O arquivo editável no Fritzing está disponível em [hardware/esquemas/Esquematico_PET_Tranca.fzz](../hardware/esquemas/Esquematico_PET_Tranca.fzz).

## Ferramentas e alimentação

- Protoboard, cabos jumper, cabo para Arduino Nano e multímetro.
- Alimentação do Arduino Nano e módulos lógicos (`5 V` para Nano/FPM10A/relé/OLED e **`3,3 V`** para o MFRC522).
- Fonte dedicada separada para alimentar o fecho elétrico **HDL FEC-91 CA** através dos contatos do relé.

## Tabela de conexões (confirmada nos sketches)

| Pino no Arduino Nano | Módulo / Componente | Pino no módulo | Função e observação |
| --- | --- | --- | --- |
| `D2` | Sensor biométrico FPM10A | `TX` (transmissão do sensor) | `SoftwareSerial(2, 3)` — RX do Arduino (`57600` baud) |
| `D3` | Sensor biométrico FPM10A | `RX` (recepção do sensor) | `SoftwareSerial(2, 3)` — TX do Arduino |
| `D5` | LED Vermelho | Anodo (`+`) via resistor (`220 Ω`–`330 Ω`) | `pinoLedVermelho = 5` (acesso negado) |
| `D6` | LED Verde | Anodo (`+`) via resistor (`220 Ω`–`330 Ω`) | `pinoLedVerde = 6` (acesso liberado) |
| `D7` | Módulo relé 5 V | `IN` (sinal de controle) | `#define trancaRele 7` (pulso `HIGH` por `250` ms) |
| `D9` | Leitor RFID MFRC522 | `RST` | `#define RST_PIN 9` |
| `D10` | Leitor RFID MFRC522 | `SDA` (`SS`) | `#define SS_PIN 10` |
| `D11` | Leitor RFID MFRC522 | `MOSI` | SPI hardware do Arduino Nano |
| `D12` | Leitor RFID MFRC522 | `MISO` | SPI hardware do Arduino Nano |
| `D13` | Leitor RFID MFRC522 | `SCK` | SPI hardware do Arduino Nano |
| `A4` | Display OLED 128×32 I2C | `SDA` | I2C hardware (`0x3C`) |
| `A5` | Display OLED 128×32 I2C | `SCL` | I2C hardware (`0x3C`) |
| `3V3` | Leitor RFID MFRC522 | `3.3V` | **Obrigatório alimentar o MFRC522 em 3,3 V** |
| `5V` e `GND` | FPM10A, OLED, Relé, catodos LEDs | `VCC` / `GND` | Conferir tensão aceita pelo seu módulo OLED (`3,3–5 V`) e pelo FPM10A |

## Passo a passo da montagem

1. **Posicione o Arduino Nano e os módulos na protoboard** separando visualmente a linha de `5V` da linha de `3V3` (nunca misture os dois barramentos!).
2. **Conecte o MFRC522 primeiro conferindo `3,3 V`:** ligue `3.3V` do MFRC522 ao pino `3V3` do Arduino Nano e `GND` ao terra comum. Ligue os pinos SPI (`D9`–`D13`) conferindo em [Esquematico_PET_Tranca.fzz](../hardware/esquemas/Esquematico_PET_Tranca.fzz) eventuais divisores resistivos/conversores nos pinos de entrada do MFRC522.
3. **Conecte o FPM10A e o OLED:** ligue `TX`/`RX` do FPM10A em `D2`/`D3` e `SDA`/`SCL` do OLED em `A4`/`A5`.
4. **Instale os LEDs e o módulo relé:** conecte os LEDs com seus resistores limitadores em `D5` (vermelho) e `D6` (verde), e o pino de sinal `IN` do relé em `D7`.
5. **Deixe o fecho elétrico HDL desconectado na primeira fase de testes:** valide primeiro toda a lógica de leitura e o clique do relé em bancada antes de ligar os fios de potência do fecho HDL nos bornes `COM`/`NA` do relé.

## Cuidados de segurança elétrica

> [!WARNING]
> **Três verificações obrigatórias antes de energizar:**
> 1. **Proteção do MFRC522 (`3,3 V`):** o chip MFRC522 não tolera `5 V` na alimentação e suas entradas SPI não são especificadas para `5 V`. Confira sempre com multímetro e valide os divisores/adaptadores de nível conforme o esquemático `.fzz`.
> 2. **Estado do relé no boot:** no `setup()` do código original, `trancaRele` (`D7`) é definido como `OUTPUT`, mas não recebe `digitalWrite(trancaRele, LOW)` explícito. Se o seu módulo relé for do tipo *active-low* (aciona em `LOW`), a porta destravará no momento em que o Arduino ligar! Teste isso **antes** de conectar o fecho HDL.
> 3. **Isolamento de carga indutiva:** mantenha a fiação da fonte do fecho HDL isolada dos sinais lógicos e utilize proteção contra picos indutivos (diodo *flyback* para carga CC ou *snubber*/varistor para carga CA).
