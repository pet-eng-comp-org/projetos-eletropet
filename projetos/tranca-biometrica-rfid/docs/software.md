# Software — Tranca elétrica com biometria e RFID

## Fontes consultadas

Arquivos lidos diretamente em [`andreocunha/PET_Tranca_EngComp`](https://github.com/andreocunha/PET_Tranca_EngComp) no commit `ae654726c88f17eb17d03595b590ad84f251f17f`:

- `Cadastro_Biometria/` (`Cadastro_Biometria.ino`, `apagaDigital.ino`, `cadastraDigital.ino`, `mostraDigitais.ino`, `readnumber.ino`)
- `Cadastro_RFID/` (`Cadastro_RFID.ino`)
- `Leitura_Cartao_e_Biometria/` (`Leitura_Cartao_e_Biometria.ino`, `leituraBiometrica.ino`, `leituraRfid.ino`, `nomeDoUsuario.ino`)

Os arquivos (incluindo os dois `.zip` de bibliotecas) não foram importados para este repositório nesta etapa.

## Dependências identificadas

| Biblioteca / Cabeçalho | Uso | Origem no repositório original | Versão validada |
| --- | --- | --- | --- |
| `Adafruit_Fingerprint.h` | Leitor biométrico FPM10A (`57600` baud) | `Adafruit-Fingerprint-Sensor-Library-master.zip` | Pendente |
| `MFRC522.h` | Leitor RFID 13,56 MHz (SPI) | `MFRC522.zip` | Pendente |
| `SSD1306Ascii.h` e `SSD1306AsciiAvrI2c.h` | Display OLED 128×32 I2C (`0x3C`) com baixo uso de RAM | Instalação externa (Library Manager) | Pendente |
| `SoftwareSerial.h`, `SPI.h`, `Wire.h` | Comunicação serial em software, SPI e I2C | Bibliotecas padrão do core `arduino:avr` | Core pendente |

## Fluxo dos três sketches

1. **`Cadastro_Biometria.ino`:** conecta ao sensor FPM10A em `57600` baud (`SoftwareSerial(2, 3)`), exibe menu no monitor serial (`9600` baud) com opções `1` (cadastrar), `2` (remover) e `3` (listar digitais armazenadas na memória interna do sensor).
2. **`Cadastro_RFID.ino`:** inicializa o MFRC522 e imprime no monitor serial (`9600` baud) o UID em hexadecimal formatado com dois pontos (`XX:XX:XX:XX`) quando um cartão/tag compatível é aproximado.
3. **`Leitura_Cartao_e_Biometria.ino`:** executa `leituraBiometrica()` e `leituraRfid()` no `loop()`.
   - Na leitura biométrica válida (`ID != -1`), chama `nomeDoUsuario(ID)`, exibe identificação no OLED, aciona `trancaRele` por `250` ms e retorna ao repouso. Em caso de falha na busca (`fingerFastSearch()`), exibe `"NEGADO!"` e acende o LED vermelho por `1200` ms.
   - Na leitura RFID, compara o UID com os valores configurados em `leituraRfid.ino` (no repositório original, substituídos por `"00:00:00:00"` como placeholder), chamando `permitido()` (pulso de `250` ms em `trancaRele`) ou `negado()` (`2000` ms de `"NEGADO!"`).

## Privacidade e higienização antes de importar

O arquivo `Leitura_Cartao_e_Biometria/nomeDoUsuario.ino` no repositório original mapeia intervalos numéricos de `ID` para nomes de antigos usuários exibidos no display OLED. **Esses nomes pessoais não foram copiados para este acervo.** Em uma futura consolidação em `firmware/`, substituir por um mapeamento genérico/local ignorado pelo Git ou manter apenas identificadores de exemplo.

## Roteiro de preparação — ainda não executado

1. Auditar licenças das bibliotecas `.zip` e decidir entre mantê-las via Gerenciador de Bibliotecas com versão fixada ou referenciadas.
2. Instalar Arduino IDE/CLI, selecionar placa `Arduino Nano` (`arduino:avr:nano`), registrar versões exatas do core e das 3 bibliotecas.
3. Compilar os três sketches, corrigir inicialização segura de `trancaRele` no `setup()` e executar os casos em [testes](testes.md).
