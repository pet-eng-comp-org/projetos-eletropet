# Inventário e pendências — Display LED

| Material identificado | Onde localizar | Estado local |
| --- | --- | --- |
| `DISPLAY_PET.ino` | [firmware/DISPLAY_PET/DISPLAY_PET.ino](../firmware/DISPLAY_PET/DISPLAY_PET.ino) | Consolidado localmente com placeholders seguros |
| Bibliotecas ZIP (`Altairis-ESP8266-FC16`, `LedControlSPIESP8266`) | Pacotes de terceiros (referenciados no tutorial) | Não incorporados (instalação externa orientada em `software.md`) |
| `displayPET.fzz` | [Tutorial PT](https://www.instructables.com/Display-LED-Matriz-8x32-Com-NodeMCU/) e [Tutorial EN](https://www.instructables.com/8x32-LED-Matrix-Display-With-NODEMCU/) | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `Display_LED_matriz.tar.gz` | Tutoriais PT e EN | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `DisplayPET.brd` / `DisplayPET (1).brd` | Tutoriais PT e EN | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `DisplayPET_Eagle_Kicad_3D.tar.gz` | Tutoriais PT e EN | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| Fotos de componentes, protótipo e modelo 3D | Tutoriais PT e EN | Referenciadas; não incorporadas |
| Vídeo de demonstração | [YouTube](https://www.youtube.com/watch?v=5f4u0qrlE7Y) | Referenciado |

## Próximos passos

1. Baixar `displayPET.fzz`, `DisplayPET.brd` e `DisplayPET_Eagle_Kicad_3D.tar.gz` via sessão autenticada no Instructables e adicionar em `hardware/`.
2. Exportar imagem legível do esquema para `hardware/esquemas/` e completar alimentação e ligação da chave em [montagem](montagem.md).
3. Fixar versões exatas das bibliotecas/core, compilar `DISPLAY_PET.ino` e executar os testes em [testes](testes.md).
