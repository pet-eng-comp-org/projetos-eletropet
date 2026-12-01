# Arcade de jogos antigos

Construa um fliperama retrô de mesa usando um **Raspberry Pi**, o sistema **RetroPie**, um **joystick** e **botões arcade** ligados por placas controladoras USB dentro de um gabinete de madeira personalizado.

| Informação | Detalhe |
| --- | --- |
| Plataforma | Raspberry Pi (1 / Zero ou superior compatível com RetroPie) |
| Nível sugerido | Iniciante (montagem mecânica, USB e gravação de sistema em SD) |
| Tutorial original | [Instructables — Arcade De Jogos Antigos](https://www.instructables.com/Arcade-De-Jogos-Antigos/) |
| Estado neste acervo | Em elaboração; revisão pendente · Validação técnica: Não verificado |

## O que você vai precisar

- **1× Raspberry Pi** (no projeto original: Pi 1 ou Pi Zero) + fonte 5 V dedicada + cartão microSD (>= 16 GB)
- **1× Kit joystick + botões arcade** com **placa controladora USB** (*USB arcade encoder*) e chicotes
- **1× Monitor / tela HDMI** e cabo compatível
- Estrutura de madeira perfurada para montar os controles e acomodar os componentes

Veja a lista detalhada com observações sobre adaptadores em [materiais.csv](materiais.csv).

## Passo a passo para replicar

1. **Separe os componentes:** confira se há necessidade de adaptador mini-HDMI ou USB OTG caso escolha um Raspberry Pi Zero em [materiais.csv](materiais.csv).
2. **Ligue os botões ao encoder USB e construa o gabinete:** conecte os microswitches do joystick e dos botões à placa controladora USB e monte a estrutura seguindo [docs/montagem.md](docs/montagem.md).
3. **Instale e configure o RetroPie:** grave a imagem oficial do RetroPie no microSD e faça o mapeamento inicial dos botões seguindo [docs/software.md](docs/software.md).
4. **Teste antes de fechar o gabinete:** valide controles, imagem, som e temperatura seguindo [docs/testes.md](docs/testes.md).

## Como usar

1. Ligue o monitor e o Raspberry Pi na tomada.
2. Após o boot no **EmulationStation**, navegue pelos consoles usando o joystick e selecione um jogo com o botão configurado como `A` / `Start`.
3. Sempre encerre o sistema pelo menu (**Quit → Shutdown System**) antes de desligar a tomada para não corromper o cartão microSD.

## Dicas e pontos de atenção

- **Direitos autorais de jogos:** utilize apenas jogos livres (*homebrew*) ou adquiridos legalmente pelas fornecedoras oficiais; nunca hospede ROMs comerciais neste repositório.
- **Escolha do Raspberry Pi:** o tutorial original usa um Raspberry Pi 1/Zero (suficiente para consoles de 8/16 bits), mas modelos mais recentes (como Pi 3/4) rodam mais sistemas com folga e dispensam adaptadores OTG.
- **Dimensões da caixa de madeira:** o tutorial original não inclui medidas de corte; meça primeiro o diâmetro da furação dos seus botões (geralmente 28 mm ou 30 mm) e a altura interna do joystick antes de cortar a madeira.

## Referências e transparência

- [Inventário de imagens e pendências](docs/inventario.md)
- [Créditos, fontes e situação de licenças](CREDITOS.md)

> [!NOTE]
> Validação técnica atual: **Não verificado** neste repositório até o registro dos testes na bancada em [docs/testes.md](docs/testes.md).

[Voltar ao catálogo](../../README.md)
