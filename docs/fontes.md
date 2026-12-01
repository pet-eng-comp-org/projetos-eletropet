# Fontes e limites da consulta

Documentação inicial preparada em `09/11/2026` (piloto Display LED) e ampliada e consolidada em `01/12/2026` a partir das **15 publicações** do perfil institucional [Pet EngComp](https://www.instructables.com/member/Pet%20EngComp/instructables/) no Instructables e dos arquivos técnicos do **EletroPET** incorporados diretamente neste repositório.

## Publicações no Instructables (15 tutoriais → 10 projetos)

| Projeto | Idioma | Publicação no Instructables | Data | Licença no texto / metadado |
| --- | --- | --- | --- | --- |
| Arcade de jogos antigos | PT | [Arcade De Jogos Antigos](https://www.instructables.com/Arcade-De-Jogos-Antigos/) | 24/07/2024 | CC BY 4.0 / `by-nc-sa` |
| Jogo Genius com Arduino | PT | [Jogo Genius Com Arduino](https://www.instructables.com/Jogo-Genius-Com-Arduino/) | 13/01/2022 | CC BY 4.0 / `by-nc-sa` |
| Sensor de ré | PT | [Sensor De Ré](https://www.instructables.com/Sensor-De-R%C3%A9/) | 26/05/2021 | CC BY 4.0 / `by-nc-sa` |
| Matador de mosquitos | PT | [Matador De Mosquitos](https://www.instructables.com/Matador-De-Mosquitos/) | 19/03/2021 | CC BY 4.0 / `by-nc-sa` |
| Contador de pessoas | PT | [Contador De Pessoas](https://www.instructables.com/Contador-De-Pessoas/) | 04/02/2021 | CC BY 4.0 / `by-nc-sa` |
| Contador de pessoas | EN | [People Counter](https://www.instructables.com/People-Counter/) | 09/02/2021 | CC BY 4.0 / `by-nc-sa` |
| SemáforoPet | PT | [SemáforoPet](https://www.instructables.com/Sem%C3%A1foroPet/) | 15/12/2020 | CC BY 4.0 / `by-nc-sa` |
| Display LED matriz 8×32 | PT | [Display LED Matriz 8x32 Com NodeMCU](https://www.instructables.com/Display-LED-Matriz-8x32-Com-NodeMCU/) | 09/11/2020 | CC BY 4.0 / `by-nc-sa` |
| Display LED matriz 8×32 | EN | [8x32 LED Matrix Display With NODEMCU](https://www.instructables.com/8x32-LED-Matrix-Display-With-NODEMCU/) | 11/11/2020 | CC BY 4.0 / `by-nc-sa` |
| Detector de gás e temperatura | PT | [Detector De Vazamento De Gás E Altas Temperaturas](https://www.instructables.com/Detector-De-Vazamento-De-G%C3%A1s-E-Altas-Temperaturas/) | 23/09/2020 | CC BY 4.0 / `pd` (CC0) |
| Detector de gás e temperatura | EN | [Gas Leak and High Temperatures Detector](https://www.instructables.com/Gas-Leak-and-High-Temperatures-Detector/) | 02/10/2020 | CC BY 4.0 / `pd` (CC0) |
| Alimentador automático | PT | [Alimentador Automático Usando ATtiny85](https://www.instructables.com/Alimentador-Autom%C3%A1tico-Usando-ATtiny85/) | 20/04/2020 | CC BY 4.0 / `c` (Copyright) |
| Alimentador automático | EN | [Automatic Pet Feeder Using AtTiny85](https://www.instructables.com/Automatic-Pet-Feeder-Using-AtTiny85/) | 27/04/2020 | CC BY 4.0 / `pd` (CC0) |
| Tranca elétrica | PT | [Tranca Elétrica Com Biometria E Leitor RFID](https://www.instructables.com/Tranca-El%C3%A9trica-Com-Biometria-E-Leitor-RFID/) | 29/03/2020 | CC BY 4.0 / `by-nc-sa` |
| Tranca elétrica | EN | [Electric Door Lock With Fingerprint Scanner and RFID Reader](https://www.instructables.com/Electric-Door-Lock-With-Fingerprint-Scanner-and-RF/) | 31/03/2020 | CC BY 4.0 / `by-nc-sa` |

## Estado de consolidação técnica neste repositório

| Projeto | Arquivos técnicos consolidados localmente | Pendências restantes |
| --- | --- | --- |
| Display LED matriz 8×32 | [DISPLAY_PET.ino](../projetos/display-led/firmware/DISPLAY_PET/DISPLAY_PET.ino) | Anexos `.fzz`/`.brd` no Instructables (HTTP 403 sem sessão) |
| Contador de pessoas | [websocket_nodemcu.ino](../projetos/contador-de-pessoas/firmware/websocket_nodemcu/websocket_nodemcu.ino), [aplicação web](../projetos/contador-de-pessoas/software/websocket_web_page/index.js) e [esquemático Fritzing](../projetos/contador-de-pessoas/hardware/esquemas/ContadorDePessoas.fzz) | Arquivo `.brd` no Instructables |
| Detector de gás e temperatura | [gas_alert.ino](../projetos/detector-de-gas/firmware/gas_alert/gas_alert.ino) e [projeto KiCad](../projetos/detector-de-gas/hardware/pcb/GASKicad/GAS.pro) | Exportação visual de `GAS.sch` e anexo `.fzz` no Instructables |
| Sensor de ré | [SensorPET.ino](../projetos/sensor-de-re/firmware/SensorPET/SensorPET.ino) e [esquemático](../projetos/sensor-de-re/hardware/esquemas/Esquematico_SensorPET.jpg) | Revisão da linha `tone` comentada |
| SemáforoPet | [Semaforo.ino](../projetos/semaforo-pet/firmware/Semaforo/Semaforo.ino) | Anexos `.fzz`/`.brd` no Instructables |
| Tranca elétrica | [3 pastas de sketches](../projetos/tranca-biometrica-rfid/firmware/Leitura_Cartao_e_Biometria/Leitura_Cartao_e_Biometria.ino) e [esquemático Fritzing](../projetos/tranca-biometrica-rfid/hardware/esquemas/Esquematico_PET_Tranca.fzz) | Modelos 3D da caixa e arquivo `.brd` da PCB |
| Jogo Genius com Arduino | — | Link original no GitLab retornou **HTTP 404**; anexo `.fzz` no Instructables |
| Alimentador automático | — | Link original do código retornou **HTTP 404**; anexos `.fzz`/`.brd`/`.sch` no Instructables e pasta Google Drive |
| Arcade e Matador de mosquitos | Não possuem código próprio | Esquema/medidas do gabinete (`arcade`) e diagrama simples 12 V (`matador-de-mosquitos`) |

## Limites da consulta e higienização

- **Anexos no Instructables:** em `01/12/2026`, requisições diretas sem sessão autenticada às URLs de anexos (`content.instructables.com` para `.fzz`, `.brd`, `.sch`, `.ino` e `.tar.gz`) retornaram **HTTP 403 (CloudFront)**.
- **Higienização de segurança e privacidade:** credenciais Wi-Fi antigas encontradas no código original do Contador de Pessoas e nomes pessoais encontrados em `nomeDoUsuario.ino` da Tranca foram substituídos por placeholders genéricos antes da consolidação neste repositório.
- **Bibliotecas e modelos de terceiros:** pacotes `.zip` de bibliotecas externas e modelos CAD 3D de terceiros não foram copiados; cada `docs/software.md` indica a instalação pelas fontes oficiais.
- **Validação física:** nenhuma compilação nem ensaio em bancada foi executado; todos os projetos permanecem com validação técnica `Não verificado`.
