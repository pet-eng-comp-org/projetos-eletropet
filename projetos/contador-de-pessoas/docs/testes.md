# Roteiro e registro de testes — Contador de pessoas

Use este roteiro para validar primeiro o servidor local, depois o firmware e por fim a contagem de passagem na bancada.

> [!NOTE]
> Estado atual no acervo: **não executado / pendente**. Preencha os resultados após montar e testar.

## Ambiente do teste (preencha ao executar)

- Data, responsável e revisor: pendentes.
- Versão do Node.js, Arduino IDE/CLI, core `esp8266` e bibliotecas (`DHT`, `NTPClient`, `WebSockets`): pendentes.
- Revisão do firmware e circuito: pendentes.

| ID | O que testar | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Instalar pacotes em `websocket_web_page/` e rodar `node index.js` | Terminal exibe `listening on port 4000` e `http://localhost:4000` abre a página **Sala PET** | Não executado | Pendente | — |
| T02 | Compilar `websocket_nodemcu.ino` com IP local configurado | Compilação concluída sem erros | Não executado | Pendente | — |
| T03 | Ligar NodeMCU e abrir Monitor Serial (`115200` baud) | Conecta ao Wi-Fi, imprime IP e mostra `[WSc] Conectado` | Não executado | Pendente | — |
| T04 | Verificar temperatura e umidade na página web | Página atualiza temperatura (°C), umidade (%) e horário NTP | Não executado | Pendente | — |
| T05 | Passar a mão diante de `Sensor1` (`D6`) e depois `Sensor2` (`D7`) | Contador na página web sobe `+1` | Não executado | Pendente | — |
| T06 | Passar na ordem inversa (`Sensor2` → `Sensor1`), com contagem > 0 e = 0 | Decrementa `-1` quando > 0 e permanece `0` quando já está zerado | Não executado | Pendente | — |
| T07 | Bloquear os dois sensores juntos por > 5 s | Observar se ocorre reset por watchdog devido ao `while (1)` sem `yield()` | Não executado | Pendente | — |
| T08 | Abrir e fechar várias abas no navegador | Conferir se o servidor permanece estável | Não executado | Pendente | — |
| T09 | Reiniciar o Wi-Fi ou o servidor Node.js | Conferir se o NodeMCU reconecta após `2` s | Não executado | Pendente | — |

Atualize o `README.md` e o catálogo principal apenas após registrar as evidências nesta tabela.
