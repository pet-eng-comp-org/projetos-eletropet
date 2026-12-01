# Tranca elétrica com biometria e RFID

Sistema de controle de acesso para a sala do PET Engenharia de Computação da Ufes utilizando Arduino Nano, leitor biométrico óptico FPM10A, leitor RFID MFRC522 (13,56 MHz), display OLED 0,91" I2C, LEDs de status e acionamento de fecho elétrico HDL FEC-91 CA via relé, acondicionado em caixa impressa em 3D.

| Campo | Estado |
| --- | --- |
| Documentação | Em elaboração; revisão pendente |
| Validação técnica | Não verificado |
| Responsável atual | A definir pelo EletroPET |
| Preparação documental | 01/12/2026 |
| Plataforma | Arduino Nano (ATmega328P — 5 V) |
| Fontes locais de firmware/CAD | Ainda não importadas |

## Navegação

- [Materiais](materiais.csv)
- [Montagem, pinagem e segurança elétrica](docs/montagem.md)
- [Software, fluxos de cadastro e leitura](docs/software.md)
- [Plano e registro de testes](docs/testes.md)
- [Inventário de arquivos e pendências](docs/inventario.md)
- [Créditos e fontes](CREDITOS.md)

## Funcionamento identificado

Pela leitura direta dos três sketches em [`andreocunha/PET_Tranca_EngComp`](https://github.com/andreocunha/PET_Tranca_EngComp) e dos tutoriais PT/EN:

1. **Separação em 3 sketches por limite de memória do Arduino Nano:**
   - `Cadastro_Biometria`: menu via serial (`9600` baud) para cadastrar, remover e listar digitais na memória interna do módulo FPM10A (até 128 digitais).
   - `Cadastro_RFID`: lê cartões/tags/NFC e imprime o identificador hexadecimal (`UID`) no monitor serial para inclusão manual no sketch principal.
   - `Leitura_Cartao_e_Biometria`: programa principal de operação contínua que consulta o FPM10A e o MFRC522 em sequência, exibe feedback no display OLED 128×32 (`"AUTORIZADO!"`, `"NEGADO!"` ou saudação), aciona LEDs verde (`6`) ou vermelho (`5`) e pulsa o relé (`trancaRele`, pino `7`) em nível `HIGH` por `250` ms para destravar o fecho elétrico HDL FEC-91 CA.

Não houve compilação, gravação nem teste em hardware físico nesta etapa.

## Limitações e riscos identificados por leitura

- **Compatibilidade de tensão do leitor RFID MFRC522 (3,3 V vs. 5 V):** o MFRC522 opera exclusivamente com alimentação de **3,3 V** e seus pinos SPI não são especificados para 5 V pelo fabricante; a ligação direta ao Arduino Nano (5 V) requer verificação de conversor de nível ou divisores resistivos em `Esquematico_PET_Tranca.fzz`.
- **Acionamento do fecho elétrico e estado seguro no boot:** o código não inicializa explicitamente `digitalWrite(trancaRele, LOW)` no `setup()`, e um módulo relé ativo em nível baixo (*active-low*) pode disparar o fecho elétrico durante a inicialização ou inversão lógica. Além disso, o fecho HDL FEC-91 CA é uma carga indutiva externa (tipicamente 12 V CA / fonte dedicada) que exige isolamento por relé/driver e plano de acesso mecânico por chave em caso de queda de energia.
- **Lista hardcoded de UIDs e nomes pessoais:** o sketch original armazena UIDs RFID diretamente no código (`leituraRfid.ino`) e nomes de integrantes em `nomeDoUsuario.ino`; esses dados pessoais não foram reproduzidos aqui e devem ser substituídos por exemplos fictícios ou configuração local antes de eventual importação.
- **Bibliotecas ZIP de terceiros:** `PET_Tranca_EngComp` inclui `Adafruit-Fingerprint-Sensor-Library-master.zip` e `MFRC522.zip` sem arquivo `LICENSE` na raiz do repositório.

## Pendências prioritárias

- [ ] Confirmar licenças dos repositórios externos e das bibliotecas `.zip` antes de importar arquivos.
- [ ] Inspecionar `Esquematico_PET_Tranca.fzz` e `Esquematico_PET_Tranca_bb.png` para validar alimentação 3,3 V do MFRC522, módulo relé e fonte externa do fecho HDL.
- [ ] Anonimizar `nomeDoUsuario.ino` e parametrizar UIDs/configurações privadas caso o firmware seja consolidado neste acervo.
- [ ] Verificar estado inicial de `trancaRele` no `setup()` e executar os testes em [testes](docs/testes.md).

[Voltar ao catálogo](../../README.md)
