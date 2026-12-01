# Licenças e reutilização

Ainda não foi escolhida uma licença global para este acervo do **EletroPET**. A comissão deverá registrar essa decisão antes de apresentá-lo como material licenciado para reutilização.

Para materiais de terceiros (como bibliotecas externas e fotos comerciais), não incorporar cópias sem base de licenciamento e preservar os avisos originais.

## Auditoria de licenças observada em 01/12/2026

A consulta às 15 publicações do perfil institucional **Pet EngComp** no Instructables identificou divergências entre o texto e os metadados da plataforma:

| Conjunto / Projeto | Declaração no texto do tutorial | Metadado na plataforma Instructables | Ação necessária pela comissão |
| --- | --- | --- | --- |
| `arcade`, `genius-arduino`, `sensor-de-re`, `matador-de-mosquitos`, `contador-de-pessoas` (PT/EN), `semaforo-pet`, `display-led` (PT/EN), `tranca-biometrica-rfid` (PT/EN) | CC BY 4.0 | `by-nc-sa` (CC BY-NC-SA 4.0) | Confirmar licença institucional oficial do EletroPET |
| `detector-de-gas` (PT/EN) | CC BY 4.0 | `pd` (Domínio Público / CC0) | Confirmar licença institucional oficial do EletroPET |
| `alimentador-automatico` (PT) | CC BY 4.0 | `c` (*All Rights Reserved*) | Confirmar licença e alinhar metadado no Instructables |
| `alimentador-automatico` (EN) | CC BY 4.0 | `pd` (Domínio Público / CC0) | Alinhar metadado entre versão PT e EN |

Além disso:
- Bibliotecas `.zip` de terceiros (`FC16`, `LedControlSPIESP8266`, `Adafruit_Fingerprint`, `MFRC522`), modelos CAD 3D de terceiros e fotos comerciais de lojas **não foram incorporados** neste repositório; cada tutorial orienta a instalação pelas fontes oficiais dos mantenedores.
- A aplicação web de `contador-de-pessoas` traz `"license": "ISC"` em `package.json`.
- No projeto `arcade`, não devem ser hospedadas nem distribuídas ROMs de jogos protegidas por direitos autorais.

Quando a licença institucional for confirmada pela comissão, adicionar o texto oficial e atualizar o `CREDITOS.md` de cada projeto com o escopo exato.
