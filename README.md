# Projetos EletroPET

Acervo de projetos organizado pelo **EletroPET**, comissão do PET Engenharia de Computação da Ufes (Programa de Educação Tutorial) responsável pelos projetos de eletrônica, automação e IoT.

Estrutura inicial preparada em **9 de novembro de 2026**, publicada em **1 de dezembro de 2026** em [pet-eng-comp-org/projetos-eletropet](https://github.com/pet-eng-comp-org/projetos-eletropet) e ampliada em **1 de dezembro de 2026** com a documentação estruturada dos dez projetos do catálogo a partir das 15 publicações originais no Instructables e dos repositórios externos acessíveis.

## Catálogo

| Projeto | Área | Documentação | Validação técnica |
| --- | --- | --- | --- |
| [Arcade de jogos antigos](projetos/arcade/README.md) | Raspberry Pi e montagem | Em elaboração; revisão pendente | Não verificado |
| [Jogo Genius com Arduino](projetos/genius-arduino/README.md) | Jogos e eletrônica | Em elaboração; revisão pendente | Não verificado |
| [Sensor de ré](projetos/sensor-de-re/README.md) | Sensoriamento | Em elaboração; revisão pendente | Não verificado |
| [Matador de mosquitos](projetos/matador-de-mosquitos/README.md) | Eletrônica e montagem | Em elaboração; revisão pendente | Não verificado |
| [Contador de pessoas](projetos/contador-de-pessoas/README.md) | IoT e aplicação web | Em elaboração; revisão pendente | Não verificado |
| [SemáforoPet](projetos/semaforo-pet/README.md) | Eletrônica e controle com Arduino | Em elaboração; revisão pendente | Não verificado |
| [Display LED matriz 8×32](projetos/display-led/README.md) | IoT e sinalização | Piloto documentado; revisão pendente | Não verificado |
| [Detector de gás e temperatura](projetos/detector-de-gas/README.md) | IoT e sensoriamento | Em elaboração; revisão pendente | Não verificado |
| [Alimentador automático com ATtiny85](projetos/alimentador-automatico/README.md) | Automação | Em elaboração; revisão pendente | Não verificado |
| [Tranca elétrica com biometria e RFID](projetos/tranca-biometrica-rfid/README.md) | Controle de acesso | Em elaboração; revisão pendente | Não verificado |

Os 15 tutoriais do perfil foram agrupados em dez projetos. Contador de pessoas, display LED, detector de gás, alimentador e tranca têm publicações em português e inglês. As traduções devem compartilhar os mesmos arquivos técnicos.

## Por onde começar

- Para consultar o piloto: [Display LED](projetos/display-led/README.md).
- Para documentar um projeto: [primeiros passos](docs/primeiros-passos.md) e [modelo reutilizável](templates/projeto/README.md).
- Para contribuir: [guia de contribuição](CONTRIBUTING.md).
- Para organizar a comissão: [manutenção e passagem de gestão](docs/manutencao.md).
- Para acompanhar a migração: [plano de implantação](docs/plano-implantacao.md).
- Para interpretar os estados: [padrão de documentação](docs/padrao-documentacao.md).

## Organização

```text
.github/       Modelos de issues e pull requests para uso futuro
LICENSES/      Política e controle de licenças
docs/         Guias gerais, fontes e plano de implantação
templates/    Modelo para documentar novos projetos
projetos/     Uma pasta por projeto
```

Cada pasta pode conter README.md, CREDITOS.md, materiais.csv, firmware/, software/, hardware/, imagens/ e docs/. Criar apenas as pastas necessárias. O modelo define o conteúdo esperado.

## Escopo desta entrega

Os dez projetos possuem documentação estruturada (`README.md`, `CREDITOS.md`, `materiais.csv`, `docs/montagem.md`, `docs/software.md` quando aplicável, `docs/testes.md` e `docs/inventario.md`) baseada na leitura direta das 15 publicações no Instructables e dos 7 repositórios externos acessíveis no GitHub. Não inclui cópia de firmwares, bibliotecas `.zip` de terceiros, fotos ou arquivos CAD, uma vez que pendem confirmação de licenças, recuperação de dois repositórios em HTTP 404 (`jogo_genius` e `AtTiny85_Relogio`), descarga autenticada de anexos do Instructables e decisão da comissão sobre consolidação. Não houve compilação nem teste físico em hardware.

## Fontes e direitos

Acervo original: [Pet EngComp no Instructables](https://www.instructables.com/member/Pet%20EngComp/instructables/).

Consulte [créditos](CREDITOS.md), [fontes](docs/fontes.md) e [política de licenças](LICENSES/README.md). Este pacote não atribui uma licença global aos materiais de terceiros.
