# Software e configuração — Tranca elétrica com biometria e RFID

Como o **Arduino Nano** tem pouca memória Flash/RAM, o projeto é dividido em **3 programas separados** que você deve gravar em sequência na placa. Siga os passos abaixo na ordem exata!

## 1. O que você precisa instalar

1. **Arduino IDE** (selecione **Ferramentas → Placa → Arduino Nano** e verifique o **Processador**: *ATmega328P* ou *ATmega328P (Old Bootloader)* dependendo da sua placa).
2. **Bibliotecas necessárias** (disponíveis no repositório [`andreocunha/PET_Tranca_EngComp`](https://github.com/andreocunha/PET_Tranca_EngComp) e no Gerenciador de Bibliotecas):
   - `Adafruit_Fingerprint.h` (arquivo `Adafruit-Fingerprint-Sensor-Library-master.zip`)
   - `MFRC522.h` (arquivo `MFRC522.zip`)
   - `SSD1306Ascii` (`SSD1306Ascii.h` e `SSD1306AsciiAvrI2c.h` — instalada pelo Gerenciador de Bibliotecas da Arduino IDE; usa muito menos RAM que a biblioteca gráfica padrão)
   - `SoftwareSerial.h`, `SPI.h` e `Wire.h` (já inclusas no Arduino)

## 2. Como baixar os códigos

Baixe ou clone [`andreocunha/PET_Tranca_EngComp`](https://github.com/andreocunha/PET_Tranca_EngComp). Você verá três pastas de sketches:

1. `Cadastro_Biometria/` (5 abas)
2. `Cadastro_RFID/` (1 arquivo)
3. `Leitura_Cartao_e_Biometria/` (4 abas)

## 3. Passo 1 — Cadastrar as digitais (`Cadastro_Biometria.ino`)

1. Abra `Cadastro_Biometria/Cadastro_Biometria.ino` na Arduino IDE (todas as 5 abas serão abertas juntas) e carregue para o Arduino Nano.
2. Abra o **Monitor Serial** ajustado para **`9600` baud**.
3. O sensor deve responder `Sensor biometrico encontrado!` e exibir o menu:
   - Digite `1` para cadastrar uma nova digital (escolha o número de `ID` quando pedido e anote o `ID` de cada pessoa).
   - Digite `2` para apagar uma digital.
   - Digite `3` para listar os `ID`s já gravados na memória interna do FPM10A (ele guarda até 128 digitais mesmo desligado da energia).

## 4. Passo 2 — Descobrir o código dos cartões RFID (`Cadastro_RFID.ino`)

1. Abra `Cadastro_RFID/Cadastro_RFID.ino` e carregue para o Arduino Nano.
2. Abra o **Monitor Serial** a **`9600` baud**.
3. Aproxime cada cartão, chaveiro tag ou celular com NFC do leitor MFRC522.
4. Anote o código hexadecimal exibido na tela (exemplo fictício: `A1:B2:C3:D4`) para cada cartão autorizado.

## 5. Passo 3 — Configurar e gravar o código principal (`Leitura_Cartao_e_Biometria.ino`)

Abra `Leitura_Cartao_e_Biometria/Leitura_Cartao_e_Biometria.ino` (4 abas) e personalize **duas abas** antes de gravar:

1. **Na aba `leituraRfid.ino`:** substitua os placeholders `"00:00:00:00"` pelos UIDs reais que você anotou no Passo 2:
   ```cpp
   if (strID.indexOf("A1:B2:C3:D4") >= 0) {
     permitido();
   }
   else if (strID.indexOf("11:22:33:44") >= 0) {
     permitido();
   }
   ```
2. **Na aba `nomeDoUsuario.ino`:** substitua os `ID`s e nomes de exemplo pelos `ID`s cadastrados no Passo 1 (mantendo seus dados locais — não publique listas reais de usuários no GitHub):
   ```cpp
   if (ID == 0 || ID == 1) {
     Serial.println(F("Usuario 1"));
     oled.println("Usuario 1");
   }
   ```
3. **Carregue `Leitura_Cartao_e_Biometria.ino`** para o Arduino Nano. A partir daqui a tranca está pronta para operar de forma autônoma!

## 6. Dicas e solução de problemas

- **"NAO foi possivel encontrar o sensor biometrico."**: inverta os fios `TX` e `RX` do FPM10A entre `D2` e `D3` e confira a alimentação de `5 V` do sensor.
- **Display OLED não acende:** confirme se o endereço I2C do seu módulo é `0x3C` (ou altere `#define I2C_ADDRESS 0x3C` para `0x3D` se necessário) e confira `A4`/`A5`.
- **Relé acionado invertido ao ligar:** adicione `digitalWrite(trancaRele, LOW);` no `setup()` (ou `HIGH` caso use módulo relé ativo em `LOW`, invertendo também `permitido()` e `nomeDoUsuario()`).
