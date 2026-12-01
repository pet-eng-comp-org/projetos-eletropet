# Como contribuir

## Documentação local

1. Consulte o catálogo e escolha um projeto existente ou copie `templates/projeto/` para `projetos/nome-do-projeto/`.
2. Use nome de pasta em minúsculas, sem acentos e com hífens.
3. Preencha o README, os créditos e a lista de materiais. Remova instruções do modelo que não se apliquem e explique as ausências relevantes.
4. Registre fontes e pendências. Não transforme resultados do tutorial original em testes feitos pela equipe atual.
5. Peça a outro integrante que revise os links, a montagem descrita e a atribuição.

## Fluxo futuro no GitHub

Quando houver repositório publicado, abra uma issue com contexto e resultado esperado. Trabalhe em uma branch como `docs/display-led` ou `feat/nome-do-projeto`, e abra um pull request usando o modelo disponível. Um segundo integrante revisa e um responsável integra à `main`. Enquanto isso, use o mesmo checklist na revisão local.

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
