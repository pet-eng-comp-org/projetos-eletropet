# Jogo Genius com Arduino

Recriação eletrônica do clássico jogo de memória Genius utilizando Arduino Uno, quatro LEDs coloridos, seis botões (quatro para as cores e dois para seleção de dificuldade) e um buzzer para efeitos sonoros.

| Campo | Estado |
| --- | --- |
| Documentação | Em elaboração; revisão pendente |
| Validação técnica | Não verificado |
| Responsável atual | A definir pelo EletroPET |
| Preparação documental | 01/12/2026 |
| Plataforma | Arduino Uno |
| Fontes locais de firmware/CAD | Ainda não importadas (repositório GitLab em HTTP 404) |

## Navegação

- [Materiais](materiais.csv)
- [Montagem e segurança elétrica](docs/montagem.md)
- [Software e recuperação do código](docs/software.md)
- [Plano e registro de testes](docs/testes.md)
- [Inventário de arquivos e pendências](docs/inventario.md)
- [Créditos e fontes](CREDITOS.md)

## Funcionamento identificado

Pela leitura do tutorial [Jogo Genius Com Arduino](https://www.instructables.com/Jogo-Genius-Com-Arduino/):

1. Ao energizar, os 4 LEDs piscam em sequência três vezes e passam a piscar em conjunto (*modo standby*) aguardando a escolha de dificuldade.
2. Dois botões selecionam a dificuldade: pino `12` (fácil: sequência máxima de 9 cores, 15 s de resposta, LED aceso por 1/4 s) e pino `7` (difícil: sequência máxima de 15 cores, 12 s de resposta, LED aceso por 1/8 s).
3. O Arduino gera uma sequência aleatória e o jogador deve repeti-la nos 4 botões correspondentes antes de esgotar o tempo, com retorno visual/sonoro e mensagens no console serial até vitória ou erro.

Não houve recuperação do sketch original, compilação nem teste em hardware nesta etapa.

## Limitações e pendências conhecidas

- **Repositório de código indisponível (HTTP 404):** o link oficial informado no tutorial (`https://gitlab.com/petengcomp/eletropet/jogo_genius`) retornou HTTP 404 em verificação de 01/12/2026. Existem apenas capturas parciais do código (`codigopt1.png` a `codigopt8.png`) no tutorial.
- **Pinagem parcial na documentação em texto:** apenas os pinos `12` e `7` (botões de dificuldade) são citados no texto; a pinagem completa dos 4 LEDs, dos 4 botões de cor e do buzzer depende de inspeção do arquivo `Genius-PCB-SCHEMATIC-BREADBOARD.fzz` ou das imagens `montagem-SCHEMATIC.png` e `montagem-BREADBOARD.png`.
- **Anexo Fritzing com download direto bloqueado:** o acesso direto ao `.fzz` via `content.instructables.com` sem sessão retorna HTTP 403 (CloudFront).

## Pendências prioritárias

- [ ] Localizar backup interno do código original no GitLab/arquivos do PET EngComp (ou reconstruir e validar a partir das capturas `codigopt1..8.png` com revisão humana).
- [ ] Baixar e abrir `Genius-PCB-SCHEMATIC-BREADBOARD.fzz` para registrar o mapa completo de pinos e resistores (incluindo pull-up/pull-down dos 6 botões).
- [ ] Confirmar licença do tutorial e incorporar código/esquema após revisão.
- [ ] Executar testes funcionais de dificuldade, temporização, áudio e vitória/derrota.

[Voltar ao catálogo](../../README.md)
