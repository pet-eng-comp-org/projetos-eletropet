# Plano de implantação

## Etapa 1 — documentação inicial entregue

- [x] Catálogo dos dez projetos com links de origem.
- [x] Modelo de README, créditos, materiais, montagem e testes.
- [x] Guia de contribuição e padrão de estados.
- [x] Modelos de issues e pull requests para uso futuro.
- [x] Display LED documentado como piloto, com fontes e lacunas explícitas.

## Registro de publicação

- Data: 01/12/2026
- Repositório: [pet-eng-comp-org/projetos-eletropet](https://github.com/pet-eng-comp-org/projetos-eletropet)
- Visibilidade: público
- Responsável pela publicação: Leonardo Rezende (`@leonardovrezende`)

## Etapa 2 — tutoriais e consolidação de códigos (em revisão)

- [x] Extração integral das 15 publicações no Instructables (PT e EN).
- [x] Reformulação de todo o repositório para formato de tutoriais práticos passo a passo.
- [x] Consolidação local de `firmware/`, `software/` e `hardware/` dos 6 projetos com código acessível (`display-led`, `contador-de-pessoas`, `detector-de-gas`, `sensor-de-re`, `semaforo-pet`, `tranca-biometrica-rfid`), com higienização de credenciais e nomes pessoais e remoção de referências a contas pessoais antigas.
- [x] Registro de indisponibilidade (HTTP 404) dos links originais de `genius-arduino` e `alimentador-automatico`.

### Pendências para a comissão

- [ ] Revisar os tutoriais e códigos consolidados e aprovar a transição de estado para `Revisado`.
- [ ] Definir a licença institucional da documentação e dos códigos do EletroPET (resolvendo as divergências nos metadados do Instructables).
- [ ] Recuperar, via sessão autenticada no Instructables, os anexos `.fzz`/`.brd`/`.sch` ainda bloqueados em HTTP 403.
- [ ] Localizar backups internos dos dois projetos cujos links originais retornaram HTTP 404 (`jogo_genius` e `AtTiny85_Relogio`).

## Etapa 3 — validação física futura

Fixar versões de IDE/core/bibliotecas, verificar compilação quando aplicável, executar os casos de teste em bancada (começando pela conferência de tensões 3,3 V vs. 5 V e cargas indutivas) e registrar evidências conforme `docs/padrao-documentacao.md`. Publicar os estados reais, inclusive falhas. Nenhum teste físico foi executado até esta entrega.
