# Primeiros passos

Este guia serve tanto para **quem quer montar um projeto do repositório** quanto para **quem quer validar um protótipo ou escrever um novo tutorial** para o EletroPET.

## Para replicar um projeto

1. Escolha um projeto no [catálogo principal](../README.md) (se estiver começando, siga a trilha sugerida para iniciantes) e leia o `README.md` da pasta correspondente.
2. Separe todos os componentes, cabos e fonte de alimentação listados em `materiais.csv`.
3. Siga os diagramas, tabelas de pinos e alertas elétricos em `docs/montagem.md` **antes de ligar a alimentação** (atenção especial a módulos de 3,3 V como ESP8266 e MFRC522).
4. Abra o código já consolidado em `firmware/` ou `software/` deste repositório seguindo `docs/software.md`, substitua os placeholders de Wi-Fi/chaves apenas no ambiente local e grave no microcontrolador *(observação: `genius-arduino` e `alimentador-automatico` ainda aguardam recuperação do código-fonte)*.
5. Valide cada etapa seguindo `docs/testes.md`. Se encontrar um erro ou melhorar algo, abra uma issue ou pull request!

## Para validar um projeto na bancada e enviar fotos

1. Monte o circuito seguindo `docs/montagem.md` e execute cada item de verificação de `docs/testes.md`.
2. Tire uma foto nítida da montagem (e, se possível, do protótipo funcionando) evitando mostrar senhas Wi-Fi, rótulos com dados pessoais ou telas sensíveis.
3. Registre o ambiente usado (placa, versão da IDE/core, fonte) em `docs/testes.md` ou abra uma issue usando o modelo [Registro de teste em bancada](../.github/ISSUE_TEMPLATE/validacao-bancada.md).

## Para criar um novo tutorial

1. Copie a pasta `templates/projeto/` para `projetos/<nome-do-projeto>/` (use letras minúsculas, sem acentos e com hífens).
2. Preencha o `README.md`, `materiais.csv`, `docs/montagem.md`, `docs/software.md` (se houver código), `docs/testes.md` e `CREDITOS.md` em linguagem clara e passo a passo, removendo as instruções do modelo.
3. Crie apenas as subpastas com conteúdo útil (`firmware/`, `software/`, `hardware/`, `imagens/`).
4. Nunca publique senhas Wi-Fi, tokens ou dados pessoais no código ou nos prints.
5. Registre apenas testes realmente executados na bancada; itens ainda não testados devem ficar como `Pendente`.
6. Adicione o novo projeto na tabela do [README principal](../README.md) e peça a revisão de outro integrante pelo Pull Request.
