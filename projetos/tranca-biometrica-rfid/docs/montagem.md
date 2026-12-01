# Montagem — Tranca elétrica com biometria e RFID

Estado: **em elaboração; pinagem lógica extraída dos sketches, aguardando inspeção direta de `Esquematico_PET_Tranca.fzz` para confirmar conversores de nível, resistores e ligação de potência do fecho HDL**.

## Referências

- Tutoriais originais: [PT](https://www.instructables.com/Tranca-El%C3%A9trica-Com-Biometria-E-Leitor-RFID/) e [EN](https://www.instructables.com/Electric-Door-Lock-With-Fingerprint-Scanner-and-RF/).
- Esquema Fritzing referenciado: `Esquematico_PET_Tranca.fzz` e `Esquematico_PET_Tranca_bb.png` em [`andreocunha/Esquematico_Tranca`](https://github.com/andreocunha/Esquematico_Tranca).

## Conexões identificadas pelo firmware (`Leitura_Cartao_e_Biometria`)

| Origem (Arduino Nano) | Destino | Sinal / Barramento | Evidência e observação |
| --- | --- | --- | --- |
| `D2` | FPM10A (`TX` do sensor) | `SoftwareSerial` RX | `SoftwareSerial mySerial(2, 3);` |
| `D3` | FPM10A (`RX` do sensor) | `SoftwareSerial` TX | Mesmo construtor `SoftwareSerial(2, 3)` |
| `D5` | LED vermelho (anodo via resistor) | Saída digital (`OUTPUT`) | `const int pinoLedVermelho = 5;` |
| `D6` | LED verde (anodo via resistor) | Saída digital (`OUTPUT`) | `const int pinoLedVerde = 6;` |
| `D7` | Módulo relé do fecho HDL | Saída digital (`OUTPUT`) | `#define trancaRele 7` (pulso `HIGH` de 250 ms em autorização) |
| `D9` | MFRC522 (`RST`) | Reset SPI | `#define RST_PIN 9` |
| `D10` | MFRC522 (`SDA` / `SS`) | Chip Select SPI | `#define SS_PIN 10` |
| `D11`, `D12`, `D13` | MFRC522 (`MOSI`, `MISO`, `SCK`) | Barramento SPI hardware | `SPI.begin()` no Arduino Nano (ATmega328P) |
| `A4` (`SDA`), `A5` (`SCL`) | Display OLED 128×32 I2C | Barramento I2C (`0x3C`) | `Wire.begin()` + `SSD1306AsciiAvrI2c` |
| `3V3` / `5V` / `GND` | Alimentação dos módulos | Energia e terra comum | **Confirmar no `.fzz`:** MFRC522 deve usar **3,3 V**; fecho HDL usa fonte separada chaveada pelo relé |

## Cuidados críticos de segurança elétrica

1. **Módulo MFRC522 opera em 3,3 V:** **nunca** alimentar o pino `3.3V` do MFRC522 com `5 V`. Além disso, os pinos SPI do Arduino Nano operam em lógica de `5 V`, enquanto o MFRC522 não é especificado para sinais de `5 V`; conferir em `Esquematico_PET_Tranca.fzz` se há divisores resistivos/conversor de nível nos sinais `MOSI`, `SCK`, `SS` e `RST`.
2. **Carga indutiva e tensão do fecho elétrico HDL FEC-91 CA:** o fecho elétrico HDL deve ser alimentado por fonte própria compatível com sua especificação (CA ou CC conforme modelo) e acionado exclusivamente pelos contatos isolados do relé — nunca diretamente pelo pino `D7` do Arduino Nano. Prever proteção contra transientes indutivos (diodo *flyback* se carga CC, ou *snubber*/varistor se CA) e manter isolamento físico adequado entre a fiação do fecho e a eletrônica lógica.
3. **Estado inicial de `trancaRele` no boot:** o `setup()` atual declara `pinMode(trancaRele, OUTPUT)` sem definir `digitalWrite(trancaRele, LOW)` logo em seguida. Confirmar se o módulo relé utilizado é ativo-alto (`HIGH` aciona) ou ativo-baixo (`LOW` aciona) para evitar abertura indesejada da porta ao ligar ou reiniciar o Arduino.
4. **Contingência mecânica:** manter chave física/mecanismo de abertura manual funcional para casos de falta de energia elétrica ou falha do leitor.

## Roteiro para concluir a montagem documentada

1. Baixar `Esquematico_PET_Tranca.fzz` e `Esquematico_PET_Tranca_bb.png` (após confirmação de licença/importação para `hardware/esquemas/`).
2. Validar tensões de alimentação do FPM10A, OLED, MFRC522 e relé em bancada com o fecho HDL desconectado antes do teste final.
3. Conferir modelos/arquivos da caixa 3D (atualmente ausentes nos repositórios auditados).
