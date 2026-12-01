# Plano de implantação

## Etapa 1 — documentação inicial entregue

- [x] Catálogo dos dez projetos com links de origem.
- [x] Modelo de README, créditos, materiais, montagem e testes.
- [x] Guia de contribuição e padrão de estados.
- [x] Modelos de issues e pull requests para uso futuro.
- [x] Display LED documentado como piloto, com fontes e lacunas explícitas.
- [x] Estrutura empacotada para revisão local.

## Registro de publicação

- Data: 01/12/2026
- Repositório: [pet-eng-comp-org/projetos-eletropet](https://github.com/pet-eng-comp-org/projetos-eletropet)
- Visibilidade: público
- Responsável pela publicação: Leonardo Rezende (`@leonardovrezende`)

## Etapa 2 — levantamento documental dos 10 projetos (em revisão)

- [x] Extração integral e análise das 15 publicações no Instructables (PT e EN).
- [x] Leitura direta dos arquivos-fonte dos 7 repositórios GitHub acessíveis (com registro de commit/blob SHA).
- [x] Registro de indisponibilidade (HTTP 404) dos repositórios `jogo_genius` (GitLab) e `AtTiny85_Relogio` (GitHub).
- [x] Preenchimento de `README.md`, `CREDITOS.md`, `materiais.csv`, `docs/montagem.md`, `docs/software.md` (nos 9 projetos com software), `docs/testes.md` e `docs/inventario.md` para todos os 10 projetos, incluindo análise de segurança elétrica e privacidade.

### Pendências que dependem da comissão

- [ ] Confirmar apresentação institucional, responsáveis e revisores por projeto.
- [ ] Revisar o piloto (`display-led`) e os 9 projetos documentados, aprovando a transição de estado para `Revisado`.
- [ ] Definir a licença da documentação nova e resolver as divergências de licença nos tutoriais e nos 7 repositórios externos sem `LICENSE`.
- [ ] Decidir, para cada repositório anterior, entre mantê-lo como fonte oficial, transferi-lo ou consolidar o conteúdo preservando proveniência e removendo credenciais/dados pessoais antes da importação.
- [ ] Recuperar os arquivos bloqueados (anexos `.fzz`/`.brd`/`.sch` no Instructables via conta autenticada), os repositórios em 404 (`jogo_genius` e `AtTiny85_Relogio`) e o conteúdo da pasta no Google Drive do alimentador.

| Ordem sugerida | Trabalho restante | Critério de conclusão |
| --- | --- | --- |
| 1 | Display LED, Contador de pessoas e Detector de gás | Licenças confirmadas, `.fzz`/`.brd`/`GASKicad` exportados, credenciais/IFTTT parametrizados e fontes importados |
| 2 | Sensor de ré, SemáforoPet e Tranca biométrica/RFID | Licenças confirmadas, esquemas exportados, `nomeDoUsuario.ino` higienizado e correções revisadas |
| 3 | Arcade e Matador de mosquitos | Esquemas/diagramas criados ou importados, medidas do gabinete/lista final conferidas |
| 4 | Jogo Genius e Alimentador automático | Códigos e bibliotecas recuperados dos backups/Drive, licenças resolvidas e esquemas abertos |

## Etapa 3 — validação física futura

Fixar versões de IDE/core/bibliotecas, verificar compilação quando aplicável, executar os casos de teste em bancada (começando pela conferência de tensões 3,3 V vs. 5 V e cargas indutivas) e registrar evidências conforme `docs/padrao-documentacao.md`. Publicar os estados reais, inclusive falhas. Nenhum teste foi executado até esta entrega.
