# Primeiros passos

Este guia serve tanto para **quem quer montar um projeto do repositório** quanto para **quem quer escrever um novo tutorial** para o EletroPET.

## Para replicar um projeto

1. Escolha um projeto no [catálogo principal](../README.md) e leia o `README.md` da pasta correspondente.
2. Separe todos os componentes, cabos e fonte de alimentação listados em `materiais.csv`.
3. Siga as ligações e alertas elétricos em `docs/montagem.md` **antes de ligar a alimentação** (atenção especial a módulos de 3,3 V como ESP8266 e MFRC522).
4. Baixe o código na origem indicada em `docs/software.md`, substitua os placeholders de Wi-Fi/chaves em ambiente local e grave no microcontrolador.
5. Valide cada etapa seguindo `docs/testes.md`. Se encontrar um erro ou melhorar algo, abra uma issue ou pull request!

## Para criar um novo tutorial

1. Copie a pasta `templates/projeto/` para `projetos/<nome-do-projeto>/` (use letras minúsculas, sem acentos e com hífens).
2. Preencha o `README.md`, `materiais.csv`, `docs/montagem.md`, `docs/software.md` (se houver código), `docs/testes.md` e `CREDITOS.md` em linguagem clara e passo a passo, removendo as instruções do modelo.
3. Crie apenas as subpastas com conteúdo útil (`firmware/`, `software/`, `hardware/`, `imagens/`).
4. Nunca publique senhas Wi-Fi, tokens ou dados pessoais no código ou nos prints.
5. Registre apenas testes realmente executados na bancada; itens ainda não testados devem ficar como `Pendente`.
6. Adicione o novo projeto na tabela do [README principal](../README.md) e peça a revisão de outro integrante pelo Pull Request.
