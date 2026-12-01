# Inventário e pendências — Contador de pessoas

| Material identificado | Onde localizar | Estado local |
| --- | --- | --- |
| `websocket_nodemcu.ino` | [firmware/websocket_nodemcu/websocket_nodemcu.ino](../firmware/websocket_nodemcu/websocket_nodemcu.ino) | Consolidado localmente com placeholders seguros e host local |
| Aplicação web (`index.js`, `package.json`, `package-lock.json`, `Procfile`, `public/*`) | [software/websocket_web_page/](../software/websocket_web_page/index.js) | Consolidada localmente (sem `.DS_Store` e com `ws://` dinâmico no frontend) |
| `ContadorDePessoas.fzz` e `ContadorDePessoas.png` | [hardware/esquemas/](../hardware/esquemas/ContadorDePessoas.png) | Consolidados localmente |
| `Contador_de_Pessoas.tar.gz` | [Tutorial PT](https://www.instructables.com/Contador-De-Pessoas/) e [Tutorial EN](https://www.instructables.com/People-Counter/) | Referenciado; download direto sem sessão retorna HTTP 403 (arquivos equivalentes já consolidados localmente) |
| `sensorpessoas.brd` | Tutoriais PT e EN | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| Capturas e fotos do tutorial | Tutoriais PT e EN | Referenciadas; não incorporadas |
| Vídeo de demonstração | [YouTube](https://www.youtube.com/embed/T7nUnCJYHRc) | Referenciado |

## Próximos passos

1. Baixar `sensorpessoas.brd` via sessão autenticada no Instructables para adicionar em `hardware/pcb/`, caso desejado.
2. Fixar versões de Node.js/Arduino IDE/bibliotecas durante o teste na bancada e registrar evidências em [testes](testes.md).
