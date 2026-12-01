# Software e gravação do ATtiny85 — Alimentador automático

Este guia orienta como preparar a Arduino IDE para gravar microcontroladores **ATtiny85** e o que é necessário recuperar para compilar o projeto original.

## 1. Situação do código-fonte

O repositório externo originalmente citado nos tutoriais (`AtTiny85_Relogio`) retornou **HTTP 404** em `01/12/2026` e ainda não foi localizado nos arquivos internos do EletroPET.

Pelo tutorial em inglês, sabemos que:
- O arquivo principal do firmware se chama **`attiny85watch.ino`**.
- O pacote original trazia **3 pastas de bibliotecas** que devem ser copiadas para `Arduino/libraries/` (bibliotecas de display OLED e relógio/USI I2C compatíveis com ATtiny85).
- Os dois botões permitem acertar a hora, e o relé é programado para acionar às `12:00 am` no exemplo original (horário ajustável no código).

## 2. Como configurar a Arduino IDE para o ATtiny85 (via ISP)

Diferente do Arduino Uno, o **ATtiny85** não tem porta USB integrada — você precisa de um **Arduino Uno como gravador ISP** (ou gravador USBasp), seguindo o roteiro citado no tutorial original (*ATtiny85 Primeiros Passos*):

1. Instale o suporte ao ATtiny85 na Arduino IDE (via *Gerenciador de Placas*, adicionando a URL do pacote `ATTinyCore` ou `damellis/attiny`).
2. Carregue o exemplo **ArduinoISP** (`Arquivo → Exemplos → 11.ArduinoISP → ArduinoISP`) no seu Arduino Uno.
3. Conecte os pinos ISP do Uno ao ATtiny85 (`D10 → RESET`, `D11 → PB0/MOSI`, `D12 → PB1/MISO`, `D13 → PB2/SCK`, `5V → VCC`, `GND → GND`, além do capacitor de `10 µF` entre `RESET` e `GND` do Arduino Uno).
4. Em **Ferramentas**, selecione **Placa: ATtiny25/45/85**, **Processador: ATtiny85**, o clock interno (ex.: 1 MHz ou 8 MHz — confirmar após recuperar o código) e **Programador: Arduino as ISP**.
5. Execute **Gravar Bootloader** (para ajustar os *fuses* de clock na primeira vez) e depois **Carregar usando Programador**.

## 3. Próximo passo para habilitar a compilação

Recuperar `attiny85watch.ino` e as 3 pastas de bibliotecas nos backups do PET EngComp (ou verificar a [pasta do Google Drive](https://drive.google.com/drive/folders/1HeXaicl6ardwZr5LtuaeoTvPOFSTYtZ-?usp=sharing)) e testar a compilação antes de gravar no chip.
