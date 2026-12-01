# Inventário e pendências — Alimentador automático com ATtiny85

| Material identificado | Onde localizar | Estado local |
| --- | --- | --- |
| Repositório `AtTiny85_Relogio` (`attiny85watch.ino` + 3 bibliotecas) | Link original citado no Instructables | Verificado em 01/12/2026: **HTTP 404** (indisponível; pendente de recuperação interna pelo EletroPET) |
| Pasta Google Drive (`EAGLE CAD`) | [Google Drive](https://drive.google.com/drive/folders/1HeXaicl6ardwZr5LtuaeoTvPOFSTYtZ-?usp=sharing) | Referenciada nos tutoriais PT e EN; não inspecionada |
| `RelogioATtiny85.fzz` | [Tutorial PT](https://www.instructables.com/Alimentador-Autom%C3%A1tico-Usando-ATtiny85/) e [Tutorial EN](https://www.instructables.com/Automatic-Pet-Feeder-Using-AtTiny85/) | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `relogio.brd` | Tutoriais PT e EN | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `relogio.sch` | Tutorial EN (Passo 4) | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| Capturas e fotos (`RelogioATtiny85_PET.png`, `ATtiny85_Relogio.png`, `placa.jpeg`, `ATtiny85_Alimentador.jpeg`, `imagem.jpg`, `codigo.jpg`) | Tutoriais PT e EN | Referenciadas; não incorporadas |
| Fotos de componentes (`attiny85-1-600x600.jpg`, `display_oled.jpg`, `pilha.png`, `placa_fenolite.jpg`, `push_button.jpg`) | Tutoriais PT e EN | **Não importar** (imagens comerciais de terceiros) |

## Ordem de trabalho

1. Resolver a divergência de licenças entre texto (CC BY 4.0), metadado PT (`All Rights Reserved`) e metadado EN (`CC0`).
2. Localizar cópia de `attiny85watch.ino` e das 3 bibliotecas junto à equipe ou verificar o conteúdo da pasta do Google Drive.
3. Baixar `relogio.sch`, `relogio.brd` e `RelogioATtiny85.fzz` autenticados no Instructables e conferir a alimentação do relé/motor.
4. Compilar, gravar e registrar [testes](testes.md).
