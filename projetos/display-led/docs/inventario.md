# Inventário e pendências — Display LED

| Material identificado | Onde localizar | Estado local |
| --- | --- | --- |
| `DISPLAY_PET.ino` | [Repositório original](https://github.com/joanavloureiro/Display_LED_matriz) (commit `a1852362dd23`, blob `5d6789a7e48cd5a36eb382b90a59256f46a78c0a`) | Lido; não importado (repositório sem arquivo `LICENSE`) |
| `Altairis-ESP8266-FC16-master.zip` | Mesmo repositório (blob `e623843acbe81e3e1775e50e2b5fee8771cec216`) | Não auditado; não importado (biblioteca de terceiros) |
| `LedControlSpipESP8266-master.zip` | Mesmo repositório (blob `7b33570c2458d59c47d86d78bd5c8021ca44fe19`) | Não auditado; não importado (biblioteca de terceiros) |
| `displayPET.fzz` | [Tutorial PT](https://www.instructables.com/Display-LED-Matriz-8x32-Com-NodeMCU/) e [Tutorial EN](https://www.instructables.com/8x32-LED-Matrix-Display-With-NODEMCU/) | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `Display_LED_matriz.tar.gz` | Tutoriais PT e EN | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `DisplayPET.brd` / `DisplayPET (1).brd` | Tutoriais PT e EN | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `DisplayPET_Eagle_Kicad_3D.tar.gz` | Tutoriais PT e EN | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| Fotos de componentes, protótipo e modelo 3D (`NodeMCU.jpg`, `Display.jpg`, `Chave.jpg`, `prototipo.jpeg`, `modelo3d.jpeg`, capturas) | Tutoriais PT e EN | Referenciadas; não incorporadas (verificar autoria de fotos de catálogo vs. fotos próprias) |
| Vídeo de demonstração | [YouTube](https://www.youtube.com/watch?v=5f4u0qrlE7Y) | Referenciado |

O tutorial apresenta uma referência textual a pacote ZIP (`DisplayPET_Eagle_Kicad_3D.zip`) e um anexo com extensão `.tar.gz`; conferir o arquivo efetivamente recuperado na migração por meio da página autenticada no Instructables. Em verificação realizada em 01/12/2026, o download direto das URLs de anexos (`content.instructables.com`) sem sessão autenticada retornou HTTP 403 (CloudFront).

## Ordem de trabalho

1. Identificar autores e licenças de cada conjunto.
2. Recuperar e comparar as versões do sketch no repositório e no pacote do tutorial.
3. Registrar URLs, revisões, data de recuperação e hashes dos arquivos importados.
4. Conferir o circuito e completar a lista de materiais.
5. Fixar dependências e verificar compilação.
6. Executar os testes físicos e revisar a documentação.

Responsável e prazo: a definir pela comissão. Estes itens são o ponto de partida da etapa 2, não tarefas concluídas nesta entrega.
