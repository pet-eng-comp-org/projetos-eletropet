# Arcade de jogos antigos

Estação de entretenimento retrô construída com Raspberry Pi de entrada (Pi 1/Zero), sistema RetroPie, joystick e botões arcade ligados a controladores USB e gabinete em madeira.

| Campo | Estado |
| --- | --- |
| Documentação | Em elaboração; revisão pendente |
| Validação técnica | Não verificado |
| Responsável atual | A definir pelo EletroPET |
| Preparação documental | 01/12/2026 |
| Plataforma | Raspberry Pi (1 / Zero) + RetroPie + controladores USB |
| Fontes locais de esquemas/imagens | Ainda não importadas |

## Navegação

- [Materiais](materiais.csv)
- [Montagem e segurança elétrica](docs/montagem.md)
- [Software e configuração do RetroPie](docs/software.md)
- [Plano e registro de testes](docs/testes.md)
- [Inventário de arquivos e pendências](docs/inventario.md)
- [Créditos e fontes](CREDITOS.md)

## Funcionamento identificado

Pela leitura do tutorial [Arcade De Jogos Antigos](https://www.instructables.com/Arcade-De-Jogos-Antigos/):

1. Os botões de ação/comando e os quatro eixos direcionais do joystick são ligados individualmente às entradas de um ou mais controladores USB (*USB arcade encoders*).
2. O controlador USB e o monitor são conectados ao Raspberry Pi (modelo 1 ou Zero no projeto original), acondicionados em uma estrutura de madeira perfurada sob medida.
3. O sistema operacional RetroPie é gravado e inicializado no Raspberry Pi, onde cada entrada do controle USB é mapeada e os jogos compatíveis são carregados legalmente.

Não houve montagem, gravação de imagem nem teste físico nesta etapa.

## Como avançar para a reprodução

1. Recuperar a imagem `Arcade Schematic.png` do tutorial original (após conferência de licença/autoria) ou elaborar um diagrama próprio para `hardware/esquemas/`.
2. Definir o modelo exato de Raspberry Pi, placa controladora USB (1 ou 2 jogadores), monitor/cabo de vídeo e fonte de alimentação no [inventário de materiais](materiais.csv).
3. Instalar a imagem do RetroPie compatível com o modelo escolhido seguindo [software](docs/software.md).
4. Validar controles, vídeo, áudio e aquecimento em bancada antes de fechar o gabinete e registrar em [testes](docs/testes.md).

## Limitações e pendências conhecidas

- **Ausência de código próprio e medidas mecânicas:** o tutorial não fornece código customizado, arquivo CAD/corte do gabinete de madeira nem lista detalhada de quantidades de botões, cabos e fonte.
- **Direitos autorais de jogos (ROMs):** nenhuma ROM protegida por direitos autorais deve ser incluída neste repositório; utilizar apenas títulos adquiridos legalmente ou jogos livres/*homebrew* para testes.
- **Desempenho em Raspberry Pi 1/Zero:** modelos de entrada limitam a emulação de sistemas mais exigentes; confirmar sistemas compatíveis antes de reproduzir.

## Pendências prioritárias

- [ ] Completar quantidades exatas de botões, controladores USB, fonte e dimensões do gabinete.
- [ ] Inspecionar `Arcade Schematic.png` e registrar o mapa completo de ligações do encoder USB.
- [ ] Confirmar licença do tutorial e autoria do esquema/fotos antes de importar imagens.
- [ ] Executar testes funcionais de inicialização, mapeamento de botões e estabilidade térmica.

[Voltar ao catálogo](../../README.md)
