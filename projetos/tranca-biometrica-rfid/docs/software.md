# Software e configuração — Tranca elétrica com biometria e RFID

Como o **Arduino Nano** tem pouca memória Flash/RAM, o projeto é dividido em **3 programas separados** já consolidados neste repositório. Siga os passos abaixo na ordem exata!

## 1. O que você precisa instalar

1. **Arduino IDE** (selecione **Ferramentas → Placa → Arduino Nano** e verifique o **Processador**: *ATmega328P* ou *ATmega328P (Old Bootloader)* dependendo da sua placa).
2. **Bibliotecas necessárias** (instale pelo **Gerenciador de Bibliotecas** da Arduino IDE ou pelos pacotes oficiais dos mantenedores; os `.zip` originais também constam em `PET_Tranca_EngComp.tar.gz` no Instructables):
   - **Adafruit Fingerprint Sensor Library** (`Adafruit_Fingerprint.h`)
   - **MFRC522** (`MFRC522.h`)
   - **SSD1306Ascii** (`SSD1306Ascii.h` e `SSD1306AsciiAvrI2c.h` — usa muito menos RAM que a biblioteca gráfica padrão)
   - `SoftwareSerial.h`, `SPI.h` e `Wire.h` (já inclusas no Arduino)

## 2. Como abrir os códigos

Clone o repositório oficial do EletroPET:

```bash
git clone https://github.com/pet-eng-comp-org/projetos-eletropet.git
```

Os três sketches ficam em `projetos/tranca-biometrica-rfid/firmware/`:

1. [firmware/Cadastro_Biometria/](../firmware/Cadastro_Biometria/Cadastro_Biometria.ino) (5 abas)
2. [firmware/Cadastro_RFID/](../firmware/Cadastro_RFID/Cadastro_RFID.ino) (1 arquivo)
3. [firmware/Leitura_Cartao_e_Biometria/](../firmware/Leitura_Cartao_e_Biometria/Leitura_Cartao_e_Biometria.ino) (4 abas)

## 3. Passo 1 — Cadastrar as digitais (`Cadastro_Biometria.ino`)

1. Abra [firmware/Cadastro_Biometria/Cadastro_Biometria.ino](../firmware/Cadastro_Biometria/Cadastro_Biometria.ino) na Arduino IDE (todas as 5 abas serão abertas juntas) e carregue para o Arduino Nano.
2. Abra o **Monitor Serial** ajustado para **`9600` baud**.
3. O sensor deve responder `Sensor biometrico encontrado!` e exibir o menu:
   - Digite `1` para cadastrar uma nova digital (escolha o número de `ID` quando pedido e anote o `ID` de cada pessoa).
   - Digite `2` para apagar uma digital.
   - Digite `3` para listar os `ID`s já gravados na memória interna do FPM10A (ele guarda até 128 digitais mesmo desligado da energia).

## 4. Passo 2 — Descobrir o código dos cartões RFID (`Cadastro_RFID.ino`)

1. Abra [firmware/Cadastro_RFID/Cadastro_RFID.ino](../firmware/Cadastro_RFID/Cadastro_RFID.ino) e carregue para o Arduino Nano.
2. Abra o **Monitor Serial** a **`9600` baud**.
3. Aproxime cada cartão, chaveiro tag ou celular com NFC do leitor MFRC522.
4. Anote o código hexadecimal exibido na tela (exemplo fictício: `A1:B2:C3:D4`) para cada cartão autorizado.

## 5. Passo 3 — Configurar e gravar o código principal (`Leitura_Cartao_e_Biometria.ino`)

Abra [firmware/Leitura_Cartao_e_Biometria/Leitura_Cartao_e_Biometria.ino](../firmware/Leitura_Cartao_e_Biometria/Leitura_Cartao_e_Biometria.ino) (4 abas) e personalize **duas abas** antes de gravar:

1. **Na aba [leituraRfid.ino](../firmware/Leitura_Cartao_e_Biometria/leituraRfid.ino):** substitua os placeholders `"00:00:00:00"` pelos UIDs reais que você anotou no Passo 2:
   ```cpp
   if (strID.indexOf("A1:B2:C3:D4") >= 0) {
     permitido();
   }
   else if (strID.indexOf("11:22:33:44") >= 0) {
     permitido();
   }
   ```
2. **Na aba [nomeDoUsuario.ino](../firmware/Leitura_Cartao_e_Biometria/nomeDoUsuario.ino):** substitua os `ID`s e rótulos genéricos (`"Usuario 1"`, `"Usuario 2"`, `"Usuario 3"`) pelos `ID`s cadastrados no Passo 1 (mantendo listas reais apenas no seu ambiente local, sem publicar dados pessoais no GitHub).
3. **Carregue `Leitura_Cartao_e_Biometria.ino`** para o Arduino Nano. A partir daqui a tranca está pronta para operar de forma autônoma!

## 6. Dicas e solução de problemas

- **"NAO foi possivel encontrar o sensor biometrico."**: inverta os fios `TX` e `RX` do FPM10A entre `D2` e `D3` e confira a alimentação de `5 V` do sensor.
- **Aviso de compilação em `cadastraDigital.ino`:** no arquivo original, `void cadastraDigital()` contém instruções `return p;` em alguns desvios de erro; caso seu compilador trate isso como erro estrito em C++, altere para `return;` ou retorne `uint8_t`.
- **Display OLED não acende:** confirme se o endereço I2C do seu módulo é `0x3C` (ou altere `#define I2C_ADDRESS 0x3C` para `0x3D` se necessário) e confira `A4`/`A5`.
- **Relé acionado invertido ao ligar:** adicione `digitalWrite(trancaRele, LOW);` no `setup()` (ou `HIGH` caso use módulo relé ativo em `LOW`, invertendo também `permitido()` e `nomeDoUsuario()`).
