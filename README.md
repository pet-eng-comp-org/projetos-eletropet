# Projetos EletroPET

Bem-vindo ao acervo de tutoriais práticos do **EletroPET** — comissão de eletrônica, automação e IoT do **PET Engenharia de Computação da Ufes** (Programa de Educação Tutorial).

Aqui você encontra guias passo a passo para montar, programar e testar nossos projetos com Arduino, ESP8266, ATtiny85 e Raspberry Pi, consolidados a partir dos tutoriais publicados no [perfil Pet EngComp no Instructables](https://www.instructables.com/member/Pet%20EngComp/instructables/) e dos códigos e esquemáticos mantidos pela comissão **EletroPET** diretamente neste repositório.

> [!NOTE]
> **Transparência sobre os testes:** a documentação foi organizada e revisada a partir dos códigos-fonte e tutoriais originais para servir como guia de montagem. A validação física em bancada na etapa atual está em andamento (`Não verificado` por padrão até o registro de um novo teste em `docs/testes.md`). Confira os alertas elétricos de cada projeto antes de energizar seu circuito.

---

## Escolha um projeto para montar

| Projeto | O que você vai construir | Plataforma | Tutorial | Revisão |
| --- | --- | --- | --- | --- |
| [Display LED matriz 8×32](projetos/display-led/README.md) | Painel de mensagens controlável pelo navegador na rede Wi-Fi local | NodeMCU ESP8266 | [Abrir tutorial](projetos/display-led/README.md) | Piloto em revisão |
| [Contador de pessoas](projetos/contador-de-pessoas/README.md) | Contador bidirecional com sensores IR, DHT11 e painel WebSocket | NodeMCU ESP8266 + Node.js | [Abrir tutorial](projetos/contador-de-pessoas/README.md) | Tutorial em revisão |
| [Detector de gás e temperatura](projetos/detector-de-gas/README.md) | Monitor residencial com MQ-9, DHT11 e alertas via webhook (IFTTT) | ESP-01 (ESP8266) | [Abrir tutorial](projetos/detector-de-gas/README.md) | Tutorial em revisão |
| [Arcade de jogos antigos](projetos/arcade/README.md) | Fliperama retrô de mesa com controles USB e sistema RetroPie | Raspberry Pi | [Abrir tutorial](projetos/arcade/README.md) | Tutorial em revisão |
| [Matador de mosquitos](projetos/matador-de-mosquitos/README.md) | Armadilha eletromecânica com LEDs UV e ventoinha 12 V | Circuito 12 V (sem código) | [Abrir tutorial](projetos/matador-de-mosquitos/README.md) | Tutorial em revisão |
| [Jogo Genius com Arduino](projetos/genius-arduino/README.md) | Jogo de memória com 4 LEDs, 6 botões, buzzer e 2 níveis | Arduino Uno | [Abrir tutorial](projetos/genius-arduino/README.md) | Tutorial em revisão |
| [Sensor de ré](projetos/sensor-de-re/README.md) | Sensor de distância ultrassônico com LCD 16×2, LEDs e buzzer | Arduino Uno | [Abrir tutorial](projetos/sensor-de-re/README.md) | Tutorial em revisão |
| [SemáforoPet](projetos/semaforo-pet/README.md) | Semáforo didático de 3 cores acionado por botão | Arduino Uno | [Abrir tutorial](projetos/semaforo-pet/README.md) | Tutorial em revisão |
| [Alimentador automático com ATtiny85](projetos/alimentador-automatico/README.md) | Relógio programável de baixo consumo com OLED para acionar dispensador | ATtiny85 | [Abrir tutorial](projetos/alimentador-automatico/README.md) | Tutorial em revisão |
| [Tranca elétrica com biometria e RFID](projetos/tranca-biometrica-rfid/README.md) | Controle de acesso com leitor FPM10A, MFRC522, OLED e fecho HDL | Arduino Nano | [Abrir tutorial](projetos/tranca-biometrica-rfid/README.md) | Tutorial em revisão |

---

## Como usar este repositório para replicar um projeto

Cada pasta em `projetos/` segue a mesma estrutura para facilitar a montagem do zero:

1. **Escolha o projeto** na tabela acima e leia o `README.md` para entender o funcionamento e os pontos de atenção.
2. **Separe os componentes** consultando a lista completa em `materiais.csv`.
3. **Monte o circuito** seguindo o guia passo a passo de ligação e os cuidados de segurança em `docs/montagem.md`.
4. **Configure e grave o código** (quando aplicável) usando os arquivos em `firmware/` ou `software/` deste repositório e seguindo `docs/software.md` — sempre mantendo suas senhas Wi-Fi apenas no ambiente local.
5. **Teste etapa por etapa** usando o roteiro de verificação em `docs/testes.md` antes da montagem definitiva em PCB ou gabinete.

---

## Organização do repositório

```text
projetos/     Tutoriais completos (1 pasta por projeto)
templates/    Modelo pronto para criar novos tutoriais
docs/         Guias de autoria, fontes originais e plano de implantação
LICENSES/     Regras de licenciamento e atribuição dos materiais
.github/      Modelos de issues e pull requests
```

---

## Contribuindo com novos tutoriais ou melhorias

Quer documentar um projeto novo do EletroPET, atualizar um esquema ou registrar o resultado de um teste na bancada?

- Comece pelo guia de [primeiros passos](docs/primeiros-passos.md) e copie o [modelo de tutorial](templates/projeto/README.md).
- Veja como enviar alterações no [guia de contribuição](CONTRIBUTING.md) e siga os critérios de qualidade em [padrão de documentação](docs/padrao-documentacao.md).
- Acompanhe o andamento da migração no [plano de implantação](docs/plano-implantacao.md) e na [organização da comissão](docs/manutencao.md).

## Fontes, créditos e direitos

Todo o acervo original deriva do perfil [Pet EngComp no Instructables](https://www.instructables.com/member/Pet%20EngComp/instructables/) e dos repositórios vinculados a cada projeto. Consulte [créditos](CREDITOS.md), [fontes consultadas](docs/fontes.md) e a [política de licenças](LICENSES/README.md).
