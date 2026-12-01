# Inventário e pendências — Contador de pessoas

| Material identificado | Onde localizar | Estado local |
| --- | --- | --- |
| `websocket_nodemcu/websocket_nodemcu.ino` | [Repositório GitHub](https://github.com/andreocunha/Contador_de_Pessoas) (commit `762e9d1d0cd9`, blob `53980575d649a11dd69f5232e1b8b7a530aec06b`) | Lido; não importado (contém credenciais Wi-Fi hardcoded e não tem `LICENSE`) |
| `websocket_web_page/` (`index.js`, `package.json`, `package-lock.json`, `Procfile`, `public/*`) | Mesmo repositório | Lido (`package-lock.json` não lido linha a linha); não importado |
| `Fritzing/ContadorDePessoas.fzz` e `Fritzing/image.png` | Mesmo repositório (blobs `17372a7949...`, `d06d4025ce...`) | Referenciado; não aberto nem importado |
| `exemplo.jpg` | Mesmo repositório (blob `110d82faba...`) | Referenciado; não importado |
| `ContadorDePessoas.fzz` (anexo) | [Tutorial PT](https://www.instructables.com/Contador-De-Pessoas/) e [Tutorial EN](https://www.instructables.com/People-Counter/) | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `Contador_de_Pessoas.tar.gz` | Tutoriais PT e EN | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `sensorpessoas.brd` | Tutoriais PT e EN | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| Capturas e fotos (`PrintSite.png`, `PrintFront.png`, `PrintBackEnd.png`, `PrintNodeMCU.png`, fotos de componentes e PCB) | Tutoriais PT e EN | Referenciadas; não incorporadas |
| Vídeo de demonstração | [YouTube](https://www.youtube.com/embed/T7nUnCJYHRc) | Referenciado |

## Ordem de trabalho

1. Decidir com a comissão se `andreocunha/Contador_de_Pessoas` será mantido como fonte externa ou consolidado neste repositório (removendo antes credenciais Wi-Fi do histórico/código).
2. Confirmar licença dos arquivos de código, Fritzing e `.brd`.
3. Exportar esquema legível a partir de `ContadorDePessoas.fzz` e validar alimentação dos sensores em `sensorpessoas.brd`.
4. Atualizar servidor WebSocket (removendo dependência de Heroku legado) e fixar versões de Arduino/Node.js.
5. Executar e registrar os testes em [testes](testes.md).
