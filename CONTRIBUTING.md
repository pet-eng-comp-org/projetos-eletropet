# Como contribuir

## Documentação e código

1. Consulte o [catálogo principal](README.md) e escolha um projeto existente ou copie `templates/projeto/` para `projetos/nome-do-projeto/`.
2. Use nome de pasta em minúsculas, sem acentos e com hífens.
3. Preencha o `README.md`, `CREDITOS.md`, `materiais.csv`, `docs/montagem.md`, `docs/software.md` e `docs/testes.md`. Remova instruções do modelo que não se apliquem e explique as ausências relevantes.
4. Registre fontes e pendências. Não transforme resultados do tutorial original em testes feitos pela equipe atual.
5. Peça a outro integrante que revise os links, a montagem descrita e a atribuição.

## Fluxo de contribuição no GitHub

1. Se for propor um projeto novo ou relatar uma dificuldade de montagem, abra uma issue usando os modelos em `.github/ISSUE_TEMPLATE/`.
2. Trabalhe em uma branch descritiva a partir da `main` (ex.: `docs/display-led`, `feat/novo-projeto`, `fix/montagem-sensor`).
3. Escreva commits em português no padrão Conventional Commits (ex.: `docs(semaforo-pet): adiciona foto da montagem`).
4. Abra um Pull Request usando o modelo padrão e preencha o checklist abaixo antes de solicitar revisão.

## Registrando testes em bancada e fotos

- Para registrar que um projeto foi compilado e montado fisicamente, preencha os resultados observados em `projetos/<nome-do-projeto>/docs/testes.md` e abra uma issue de [validação em bancada](.github/ISSUE_TEMPLATE/validacao-bancada.md) ou um Pull Request.
- Ao adicionar fotos ou GIFs na pasta `projetos/<nome-do-projeto>/imagens/`, use nomes descritivos em minúsculas e certifique-se de que não aparecem senhas Wi-Fi, tokens nem dados pessoais.

## Checklist de revisão

- [ ] O README explica objetivo, materiais, montagem, execução e limitações.
- [ ] Fontes, autores e licenças foram registrados por material.
- [ ] Os links internos abrem arquivos existentes.
- [ ] Os arquivos editáveis estão acompanhados de exportações legíveis, quando disponíveis.
- [ ] As versões utilizadas estão registradas; versões desconhecidas estão marcadas como pendentes.
- [ ] Não há credenciais reais nem dados pessoais desnecessários nos arquivos e imagens.
- [ ] O resultado dos testes distingue executado, não executado e não aplicável.
- [ ] O catálogo principal reflete o estado real do projeto.

Não incluir bibliotecas ou imagens de terceiros sem identificar origem e licença. Para configurações privadas, publicar exemplos e manter valores reais em arquivos locais ignorados pelo Git. O `.gitignore` não remove informações já incluídas em um histórico.

Traduções são opcionais: usar `README.en.md`, indicar a revisão traduzida e manter firmware e hardware compartilhados.

## Documentos internos da comissão

- [Primeiros passos](docs/primeiros-passos.md)
- [Padrão de documentação](docs/padrao-documentacao.md)
- [Plano de implantação](docs/plano-implantacao.md)
- [Manutenção e organização da comissão](docs/manutencao.md)
- [Fontes consultadas](docs/fontes.md)
- [Política de licenças e reutilização](LICENSES/README.md)
