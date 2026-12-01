# Projetos EletroPET

![10 Tutoriais Práticos](https://img.shields.io/badge/Tutoriais-10_projetos-2ea44f)
![Plataformas](https://img.shields.io/badge/Plataformas-Arduino_%E2%80%A2_ESP8266_%E2%80%A2_ATtiny85_%E2%80%A2_Raspberry_Pi-00979D)
![PET EngComp UFES](https://img.shields.io/badge/EletroPET-PET_EngComp_UFES-1f6feb)
[![Instructables](https://img.shields.io/badge/Instructables-Pet_EngComp-f5a623)](https://www.instructables.com/member/Pet%20EngComp/instructables/)

Bem-vindo aos tutoriais práticos do **EletroPET** — comissão de eletrônica, automação e IoT do **PET Engenharia de Computação da Ufes** (Programa de Educação Tutorial).

Aqui você encontra guias passo a passo para **montar, programar e testar do zero** nossos projetos com Arduino, ESP8266, ATtiny85 e Raspberry Pi, reunindo códigos-fonte, listas de materiais, cuidados de segurança elétrica e esquemas consolidados a partir do [perfil Pet EngComp no Instructables](https://www.instructables.com/member/Pet%20EngComp/instructables/).

> [!NOTE]
> **Transparência sobre validação em bancada:** toda a documentação foi organizada e revisada a partir dos códigos-fonte e tutoriais originais. A validação física atual na bancada segue marcada como `Não verificado` por padrão até o registro de novos ensaios em `docs/testes.md`. Leia os alertas elétricos de cada projeto antes de energizar seu circuito.

---

## Por onde começar? (Trilha sugerida para iniciantes)

Se esta é sua primeira vez com eletrônica ou microcontroladores, siga esta ordem progressiva:

1. **Sem programação (eletrônica pura):** [Matador de mosquitos](projetos/matador-de-mosquitos/README.md) — circuito simples de `12 V` com LEDs UV, resistores e ventoinha.
2. **Primeiro projeto com Arduino:** [SemáforoPet](projetos/semaforo-pet/README.md) — `3 LEDs`, `1 botão` e apenas `32 linhas` de código sem bibliotecas extras (com guia para simular no Wokwi).
3. **Sensores, display e simulação gratuita:** [Sensor de ré](projetos/sensor-de-re/README.md) — sensor ultrassônico `HC-SR04` + display `LCD 16×2` com [simulação no Tinkercad](https://www.tinkercad.com/things/aId6H0RIsX6).
4. **Primeiro projeto Wi-Fi / IoT:** [Display LED matriz 8×32](projetos/display-led/README.md) — painel luminoso controlável pelo navegador na sua rede Wi-Fi local.

---

## Catálogo de tutoriais

| Projeto | Nível | Plataforma | O que você vai construir | Recursos e demonstração |
| --- | --- | --- | --- | --- |
| [SemáforoPet](projetos/semaforo-pet/README.md) | 🟢 Iniciante | Arduino Uno | Semáforo didático de 3 cores acionado por botão | [Código](projetos/semaforo-pet/firmware/Semaforo/Semaforo.ino) · [Vídeo](https://www.youtube.com/watch?v=QE1rujrT32k) |
| [Matador de mosquitos](projetos/matador-de-mosquitos/README.md) | 🟢 Iniciante | Circuito 12 V (sem código) | Armadilha eletromecânica com LEDs UV e ventoinha | Circuito 12 V · [Vídeo](https://www.youtube.com/watch?v=ppOH6jXPSS0) |
| [Sensor de ré](projetos/sensor-de-re/README.md) | 🟢 Iniciante | Arduino Uno | Sensor ultrassônico com LCD 16×2, 4 LEDs e buzzer | [Código](projetos/sensor-de-re/firmware/SensorPET/SensorPET.ino) · [Esquema](projetos/sensor-de-re/hardware/esquemas/Esquematico_SensorPET.jpg) · [Tinkercad](https://www.tinkercad.com/things/aId6H0RIsX6) |
| [Arcade de jogos antigos](projetos/arcade/README.md) | 🟢 Iniciante | Raspberry Pi | Fliperama retrô de mesa com controles USB e RetroPie | Guia completo (RetroPie) |
| [Jogo Genius com Arduino](projetos/genius-arduino/README.md) | 🟢 Iniciante | Arduino Uno | Jogo de memória com 4 LEDs, 6 botões e buzzer | Guia de montagem *(código pendente)* |
| [Display LED matriz 8×32](projetos/display-led/README.md) | 🟡 Intermediário | NodeMCU ESP8266 | Painel de mensagens controlável pelo navegador via Wi-Fi | [Código](projetos/display-led/firmware/DISPLAY_PET/DISPLAY_PET.ino) · [Vídeo](https://www.youtube.com/watch?v=5f4u0qrlE7Y) |
| [Contador de pessoas](projetos/contador-de-pessoas/README.md) | 🟡 Intermediário | NodeMCU ESP8266 + Node.js | Contador bidirecional com IR, DHT11 e painel WebSocket | [Código](projetos/contador-de-pessoas/firmware/websocket_nodemcu/websocket_nodemcu.ino) · [Esquema](projetos/contador-de-pessoas/hardware/esquemas/ContadorDePessoas.png) · [Vídeo](https://www.youtube.com/watch?v=T7nUnCJYHRc) |
| [Detector de gás e temperatura](projetos/detector-de-gas/README.md) | 🟡 Intermediário | ESP-01 (ESP8266) | Monitor didático com MQ-9, DHT11 e alertas por webhook | [Código](projetos/detector-de-gas/firmware/gas_alert/gas_alert.ino) · [PCB KiCad](projetos/detector-de-gas/hardware/pcb/GASKicad/GAS.pro) · [Vídeo](https://www.youtube.com/watch?v=7A-mquzERpM) |
| [Alimentador automático com ATtiny85](projetos/alimentador-automatico/README.md) | 🟡 Intermediário | ATtiny85 | Relógio compacto de baixo consumo com OLED e dispensador | Guia de montagem *(código pendente)* |
| [Tranca elétrica com biometria e RFID](projetos/tranca-biometrica-rfid/README.md) | 🔴 Avançado | Arduino Nano | Controle de acesso com FPM10A, MFRC522, OLED e fecho HDL | [Código](projetos/tranca-biometrica-rfid/firmware/Leitura_Cartao_e_Biometria/Leitura_Cartao_e_Biometria.ino) · [Esquema](projetos/tranca-biometrica-rfid/hardware/esquemas/Esquematico_PET_Tranca_bb.png) · [Vídeo](https://youtu.be/R6g6OCcaGnA) |

---

## Como usar este repositório para replicar um projeto

Cada pasta em `projetos/` segue a mesma sequência para facilitar a montagem do zero:

1. **Escolha o projeto** na tabela acima e leia o `README.md` para entender o funcionamento e os pontos de atenção.
2. **Separe os componentes** consultando a lista completa em `materiais.csv`.
3. **Monte o circuito** seguindo o guia passo a passo de ligação e os cuidados de segurança elétrica em `docs/montagem.md`.
4. **Configure e grave o código** (quando aplicável) usando os arquivos em `firmware/` ou `software/` deste repositório e seguindo `docs/software.md` — sempre mantendo suas senhas Wi-Fi apenas no ambiente local.
5. **Teste etapa por etapa** usando o roteiro de verificação em `docs/testes.md` antes da montagem definitiva em PCB ou gabinete.

---

## Montou um projeto ou quer contribuir?

- **Montou e testou um projeto na bancada?** Registre o resultado e envie fotos do protótipo abrindo uma issue de [validação em bancada](.github/ISSUE_TEMPLATE/validacao-bancada.md) (lembre-se de ocultar senhas de Wi-Fi e dados pessoais).
- **Quer documentar um projeto novo ou corrigir um tutorial?** Comece pelo guia de [primeiros passos](docs/primeiros-passos.md), copie o [modelo de tutorial](templates/projeto/README.md) e siga o [guia de contribuição](CONTRIBUTING.md).

## Fontes, créditos e direitos

Todo o acervo original deriva do perfil [Pet EngComp no Instructables](https://www.instructables.com/member/Pet%20EngComp/instructables/) e dos arquivos mantidos pela comissão **EletroPET**. Consulte [créditos](CREDITOS.md), [fontes consultadas](docs/fontes.md) e a [política de licenças](LICENSES/README.md).
