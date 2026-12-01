# Alimentador automático com ATtiny85

Construa um relógio temporizado compacto e de baixo consumo com **ATtiny85**, **display OLED 0,96"** e **pilha CR2032**, projetado para disparar um **relé** e um **motor *vibracall*** no horário programado para liberar ração (especialmente para aquários ou pequenos animais).

| Informação | Detalhe |
| --- | --- |
| Plataforma | ATtiny85 (programável pela Arduino IDE via ISP) |
| Nível sugerido | Intermediário (programação ISP do ATtiny85 + hardware compacto) |
| Repositório citado | Repositório antigo `AtTiny85_Relogio` *(atualmente indisponível — HTTP 404)* |
| Pasta EAGLE referenciada | [Arquivos no Google Drive](https://drive.google.com/drive/folders/1HeXaicl6ardwZr5LtuaeoTvPOFSTYtZ-?usp=sharing) |
| Tutorial no Instructables | [Instructables (PT)](https://www.instructables.com/Alimentador-Autom%C3%A1tico-Usando-ATtiny85/) · [Instructables (EN)](https://www.instructables.com/Automatic-Pet-Feeder-Using-AtTiny85/) |
| Estado neste acervo | Em elaboração; revisão pendente · Validação técnica: Não verificado |

> [!WARNING]
> **Aviso sobre os arquivos originais:** o repositório externo originalmente citado no Instructables (`AtTiny85_Relogio`) retornou **HTTP 404** em `01/12/2026`. Para replicar este projeto no momento, verifique a [pasta do Google Drive](https://drive.google.com/drive/folders/1HeXaicl6ardwZr5LtuaeoTvPOFSTYtZ-?usp=sharing) ou baixe `relogio.sch`, `relogio.brd` e `RelogioATtiny85.fzz` com conta logada no Instructables, e aguarde a recuperação do sketch `attiny85watch.ino` e das 3 bibliotecas junto aos arquivos internos do EletroPET.

## O que você vai precisar

- **1× Microcontrolador ATtiny85** (com soquete DIP-8 recomendado) + programador ISP (ex.: Arduino Uno como ISP)
- **1× Display OLED 0,96"**
- **1× Pilha botão CR2032** com suporte + **2× Botões táteis (*pushbutton*)**
- **1× Etapa de acionamento** (relé + driver/transistor + diodo *flyback* e motor *vibracall*, citados no tutorial em inglês)
- Placa de fenolite / PCB (`relogio.brd`)

Veja a lista completa em [materiais.csv](materiais.csv).

## Passo a passo para replicar

1. **Separe os componentes e o gravador ISP:** confira todos os itens (incluindo o conjunto relé/motor *vibracall* citado na versão EN) em [materiais.csv](materiais.csv).
2. **Confira o esquemático e monte em protoboard:** abra `RelogioATtiny85.fzz` ou `relogio.sch` para validar pinos do OLED, botões e alimentação da etapa de potência em [docs/montagem.md](docs/montagem.md).
3. **Prepare a Arduino IDE para ATtiny85 e recupere o código:** configure o suporte ao ATtiny85 via ISP e organize `attiny85watch.ino` + bibliotecas seguindo [docs/software.md](docs/software.md).
4. **Teste o relógio e o acionamento em bancada:** valide o ajuste pelos botões e a tensão da pilha CR2032 durante o disparo usando [docs/testes.md](docs/testes.md).

## Como usar

1. Use os **dois botões táteis** para acertar a hora no relógio exibido pelo display OLED 0,96".
2. Quando o relógio atingir o horário programado (`12:00 am` no exemplo original), o relé é acionado ligando o motor *vibracall* para dispensar a ração.

## Referências e transparência

- [Inventário de anexos, pasta do Drive e divergência de licenças](docs/inventario.md)
- [Créditos, fontes e situação de licenças](CREDITOS.md)

> [!NOTE]
> Validação técnica atual: **Não verificado** neste repositório até a recuperação de `attiny85watch.ino` e registro dos ensaios em [docs/testes.md](docs/testes.md).

[Voltar ao catálogo](../../README.md)
