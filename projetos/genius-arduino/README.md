# Jogo Genius com Arduino

Construa sua própria versão eletrônica do clássico jogo de memória **Genius** com **Arduino Uno**, **4 LEDs coloridos**, **6 botões táteis** (4 para as cores e 2 para escolher a dificuldade) e **1 buzzer** para efeitos sonoros.

| Informação | Detalhe |
| --- | --- |
| Plataforma | Arduino Uno |
| Nível sugerido | Iniciante (LEDs, botões, buzzer e lógica de jogo) |
| Repositório citado | `gitlab.com/petengcomp/eletropet/jogo_genius` *(atualmente indisponível — HTTP 404)* |
| Tutorial original | [Instructables — Jogo Genius Com Arduino](https://www.instructables.com/Jogo-Genius-Com-Arduino/) |
| Estado neste acervo | Em elaboração; revisão pendente · Validação técnica: Não verificado |

> [!WARNING]
> **Aviso sobre o código-fonte:** o repositório original no GitLab (`gitlab.com/petengcomp/eletropet/jogo_genius`) retornou HTTP 404 em `01/12/2026`. Para replicar o projeto neste momento, será necessário baixar o esquema Fritzing (`Genius-PCB-SCHEMATIC-BREADBOARD.fzz`) com conta logada no Instructables e recuperar o código a partir das 8 imagens de código publicadas no tutorial (ou de um backup interno do PET EngComp).

## O que você vai precisar

- **1× Arduino Uno** + cabo USB / fonte 5 V
- **4× LEDs de cores diferentes** + **4× Resistores de 330 Ω**
- **6× Botões táteis (pushbutton)** (4 para jogar + 2 para dificuldade)
- **1× Buzzer 5 V** + **1× Resistor de 1 kΩ**
- Protoboard, jumpers e, opcionalmente, placa PCB

Veja a lista completa em [materiais.csv](materiais.csv).

## Passo a passo para replicar

1. **Separe os componentes:** confira as quantidades e resistores em [materiais.csv](materiais.csv).
2. **Monte o circuito na protoboard:** consulte os pinos já conhecidos (`12` para fácil e `7` para difícil) e como abrir o esquema completo `.fzz` em [docs/montagem.md](docs/montagem.md).
3. **Recupere e configure o código:** siga as orientações para recuperar o sketch a partir do tutorial e personalizar os `#define` de dificuldade em [docs/software.md](docs/software.md).
4. **Teste as duas dificuldades:** valide inicialização, sequência, tempo limite e áudio usando [docs/testes.md](docs/testes.md).

## Como jogar (regras implementadas no projeto)

1. Ao ligar, os **4 LEDs piscam em sequência 3 vezes** e depois passam a piscar todos juntos (*modo standby*) aguardando você escolher o nível:
   - **Dificuldade Fácil** (botão no pino `12`): sequência máxima de **9 cores**, tempo limite de **15 s** para responder e cada LED acende por **1/4 s** (`250` ms).
   - **Dificuldade Difícil** (botão no pino `7`): sequência máxima de **15 cores**, tempo limite de **12 s** para responder e cada LED acende por **1/8 s** (`125` ms).
2. O Arduino mostra uma sequência aleatória de cores (que aumenta em `+1` cor a cada acerto).
3. Se você completar todas as rodadas do nível escolhido, vence com música de vitória; se errar uma cor ou estourar o tempo, o jogo reinicia para o *standby* aguardando nova escolha de dificuldade.

## Referências e transparência

- [Inventário de anexos, imagens do código e pendências](docs/inventario.md)
- [Créditos, fontes e situação de licenças](CREDITOS.md)

> [!NOTE]
> Validação técnica atual: **Não verificado** neste repositório até a recuperação do sketch e registro dos testes na bancada em [docs/testes.md](docs/testes.md).

[Voltar ao catálogo](../../README.md)
