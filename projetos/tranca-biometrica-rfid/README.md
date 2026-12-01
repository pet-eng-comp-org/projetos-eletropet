# Tranca elétrica com biometria e RFID

Monte um sistema de controle de acesso desenvolvido pelo **EletroPET** com **Arduino Nano**, **leitor biométrico óptico FPM10A** e **leitor RFID MFRC522 (13,56 MHz)** para destravar um **fecho elétrico HDL FEC-91 CA** via relé — permitindo entrar por impressão digital, cartão/tag RFID ou celular com NFC, com mensagens em um **display OLED 0,91"**.

| Informação | Detalhe |
| --- | --- |
| Plataforma | Arduino Nano (ATmega328P — 5 V) |
| Nível sugerido | Intermediário / Avançado (SPI 3,3 V + UART + I2C + fecho elétrico) |
| Demonstração em vídeo | [YouTube — Tranca em funcionamento](https://youtu.be/R6g6OCcaGnA) |
| Firmware neste repositório | [firmware/Cadastro_Biometria/](firmware/Cadastro_Biometria/Cadastro_Biometria.ino) · [firmware/Cadastro_RFID/](firmware/Cadastro_RFID/Cadastro_RFID.ino) · [firmware/Leitura_Cartao_e_Biometria/](firmware/Leitura_Cartao_e_Biometria/Leitura_Cartao_e_Biometria.ino) |
| Esquemático neste repositório | [hardware/esquemas/Esquematico_PET_Tranca.fzz](hardware/esquemas/Esquematico_PET_Tranca.fzz) |
| Tutorial no Instructables | [Instructables (PT)](https://www.instructables.com/Tranca-El%C3%A9trica-Com-Biometria-E-Leitor-RFID/) · [Instructables (EN)](https://www.instructables.com/Electric-Door-Lock-With-Fingerprint-Scanner-and-RF/) |
| Estado neste acervo | Em elaboração; revisão pendente · Validação técnica: Não verificado |

## Prévia do circuito

![Esquemático da Tranca Elétrica com Biometria e RFID](hardware/esquemas/Esquematico_PET_Tranca_bb.png)

## O que você vai precisar

- **1× Arduino Nano** + cabo mini-USB / fonte para eletrônica
- **1× Sensor biométrico óptico FPM10A** (memória interna para até 128 digitais)
- **1× Leitor RFID MFRC522 (13,56 MHz)** + cartões/tags MIFARE
- **1× Display OLED 0,91" 128×32 I2C** (endereço `0x3C`)
- **1× Fecho elétrico HDL FEC-91 CA** + **1× Módulo relé 5 V** + fonte dedicada para o fecho
- **1× LED verde + 1× LED vermelho** + **2× Resistores limitadores** (ex.: `220 Ω` a `330 Ω`)
- Protoboard, jumpers e, opcionalmente, PCB + caixa impressa em 3D

Veja a lista completa em [materiais.csv](materiais.csv).

## Passo a passo para replicar

1. **Separe os componentes e a fonte do fecho:** confira todos os itens e atenções sobre o módulo relé em [materiais.csv](materiais.csv).
2. **Monte o circuito na protoboard:** ligue o FPM10A (`D2`/`D3`), o MFRC522 (`D9`–`D13` em **3,3 V**!), o OLED (`A4`/`A5`), os LEDs (`D5`/`D6`) e o relé (`D7`) seguindo o esquemático em [docs/montagem.md](docs/montagem.md).
3. **Execute os 3 programas na ordem certa:** como a memória do Arduino Nano é pequena, o cadastro e a leitura ficam em 3 pastas locais em `firmware/` — siga a sequência (1. `Cadastro_Biometria` → 2. `Cadastro_RFID` → 3. `Leitura_Cartao_e_Biometria`) em [docs/software.md](docs/software.md).
4. **Teste na bancada antes de instalar na porta:** valide o relé sem o fecho conectado, teste autorizados/negados e só depois acople o fecho HDL usando [docs/testes.md](docs/testes.md).

## Como funciona na prática

- **Por biometria:** ao encostar o dedo no FPM10A, o Arduino busca o `ID` na memória do sensor. Se encontrar, exibe o nome correspondente no OLED, acende o LED verde e pulsa o relé (`D7`) por `250` ms para destravar a porta. Se não reconhecer, exibe `"NEGADO!"` e acende o LED vermelho.
- **Por RFID / NFC:** ao aproximar uma tag cadastrada no MFRC522, exibe `"AUTORIZADO!"`, acende o LED verde e aciona o relé por `250` ms. Tags não cadastradas mostram `"NEGADO!"`.

## Dicas e pontos de atenção críticos

> [!WARNING]
> **Leia antes de ligar qualquer fio:**
> 1. **O leitor MFRC522 usa `3,3 V` — nunca ligue no `5V`!** Confira também em [hardware/esquemas/Esquematico_PET_Tranca.fzz](hardware/esquemas/Esquematico_PET_Tranca.fzz) como os sinais SPI (`D9`–`D13`) do Arduino Nano (5 V) são adaptados para o MFRC522.
> 2. **Não ligue o fecho HDL direto no pino `D7`:** o fecho elétrico HDL FEC-91 CA precisa de fonte própria compatível e deve ser chaveado pelos contatos isolados do módulo relé.
> 3. **Mantenha chave mecânica reserva:** caso falte energia elétrica na sala, tenha sempre abertura mecânica tradicional funcionando.

## Referências e transparência

- [Inventário de arquivos, bibliotecas e pendências](docs/inventario.md)
- [Créditos, fontes e situação de licenças](CREDITOS.md)

> [!NOTE]
> Validação técnica atual: **Não verificado** neste repositório até o registro dos ensaios na bancada em [docs/testes.md](docs/testes.md).

[Voltar ao catálogo](../../README.md)
