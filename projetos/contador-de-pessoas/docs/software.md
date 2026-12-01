# Software — Contador de pessoas

## Fontes consultadas

Arquivos lidos diretamente em [`andreocunha/Contador_de_Pessoas`](https://github.com/andreocunha/Contador_de_Pessoas) no commit `762e9d1d0cd9f41b912f9c967a34cb376a9095b0`:

- Firmware: `websocket_nodemcu/websocket_nodemcu.ino` (blob SHA `53980575d649a11dd69f5232e1b8b7a530aec06b`)
- Backend: `websocket_web_page/index.js` (blob SHA `bed0f25bf08582830f9a5cf3e09af392bd882321`), `websocket_web_page/package.json` (`f72c49c3408cbf86d8a74b94a1624e4d8ec02c74`), `websocket_web_page/Procfile` (`bef5264b4657b1efb67680cff62a4459686f4dea`)
- Frontend: `websocket_web_page/public/index.html` (`37fff373b1cded970a91114e47b1d3b139aa8b84`), `websocket_web_page/public/index.js` (`3c4d91dc0e214eae33f745137bd3a71fb0fc0654`), `websocket_web_page/public/styles.css` (`fb1b768edcd3d37fde8db64db5374fe3b63fd81d`)

Os arquivos não foram importados para este repositório nesta etapa.

## Subsistema 1 — Firmware NodeMCU (`websocket_nodemcu.ino`)

### Dependências identificadas

| Cabeçalho / Biblioteca | Finalidade | Versão validada |
| --- | --- | --- |
| `ESP8266WiFi.h` | Conexão Wi-Fi do NodeMCU | Core ESP8266 pendente |
| `DHT.h` (Adafruit DHT sensor library) | Leitura de temperatura e umidade do DHT11 | Pendente |
| `NTPClient.h` e `WiFiUdp.h` | Sincronização de horário (`pool.ntp.org`, offset `-10800` s) | Pendente |
| `WebSocketsClient.h` (Links2004 / arduinoWebSockets) | Cliente WebSocket para envio da telemetria | Pendente |

### Parâmetros e protocolo identificados

- **Serial:** `115200` baud.
- **Credenciais Wi-Fi:** definidas nas constantes `ssid` e `password` (no código original há credenciais reais expostas que **devem ser substituídas** e isoladas em `secrets.h` local antes de qualquer versão futura).
- **Destino WebSocket no código original:** `webSocket.begin("contador-de-pessoas.herokuapp.com", 80, "/")` (há linha comentada para `localhost` na porta `4000`, com intervalo de reconexão de `2000` ms).
- **Payload enviado:** string CSV no formato `"<temp>,<umid>,<dia_da_semana> - <HH:MM:SS>,<qtdPessoas>"` enviada em `webSocketEvent` quando recebe `WStype_TEXT`.
- **Observação de comportamento no código:** `webSocket.loop()` só é chamado dentro de `contaPessoas()` (após passagem) ou `verificaAlteracaoDados()` (quando temperatura ou umidade mudam), em vez de ser executado a cada ciclo de `loop()`. Além disso, `contaPessoas()` entra em `while (1)` até que um dos sensores mude de estado ou ambos fiquem em `1`, sem chamada explícita a `yield()`.

## Subsistema 2 — Backend Node.js (`websocket_web_page/`)

### Dependências em `package.json`

| Pacote | Faixa declarada | Papel |
| --- | --- | --- |
| `express` | `^4.17.1` | Servidor HTTP estático para `public/` |
| `ws` | `^7.4.1` | Servidor WebSocket (`new WebSocket.Server({ server })`) |
| `nodemon` | `^2.0.6` | Execução via script `"start": "nodemon node index.js"` |

> **Nota editorial:** os tutoriais do Instructables citam `socket.io`, mas o código real encontrado no repositório usa a biblioteca `ws` com WebSocket padrão.

### Funcionamento identificado em `index.js`

- Escuta em `process.env.PORT || 4000` e serve arquivos estáticos de `public/`.
- Inicializa `dados = "0,0,Segunda - 00:00,0"`.
- A cada conexão (`wss.on('connection')`), envia `dados` imediatamente, atualiza `dados` quando recebe mensagem (`ws.on('message')`) e cria um `setInterval` de `100` ms enviando `dados` ao cliente quando `ws.bufferedAmount == 0`.
- **Pontos de atenção na manutenção:** o `Procfile` (`web: npm run start`) refere-se ao Heroku (serviço gratuito descontinuado em 2022), `nodemon` está em `dependencies` com comando `"nodemon node index.js"` e o `setInterval` não é limpo no fechamento da conexão (`close`).

## Subsistema 3 — Frontend (`websocket_web_page/public/`)

- `index.html`: página em português (`Sala PET`) exibindo última atualização (`#data`), quantidade de pessoas (`#contador`), temperatura (`#temp`) e umidade (`#umidade`).
- `index.js`: abre `new WebSocket("wss://contador-de-pessoas.herokuapp.com/")` (com exemplo comentado `ws://192.168.15.10:4000`), divide `event.data.split(",")` e atualiza o DOM via `innerHTML`.

## Roteiro de preparação — ainda não executado

1. Definir se os fontes serão mantidos no repositório original ou migrados para `firmware/websocket_nodemcu/` e `software/backend/` + `software/frontend/`.
2. Substituir o host Heroku por endereço local ou servidor institucional ativo tanto no `.ino` quanto em `public/index.js`, evitando credenciais no código versionado.
3. Instalar e registrar versões exatas de Node.js, Arduino IDE/CLI, core ESP8266 e bibliotecas Arduino (`DHT`, `NTPClient`, `WebSocketsClient`).
4. Subir o backend localmente (`node index.js`), validar envio/recebimento WebSocket e compilar o firmware sem erros.
5. Executar os casos descritos em [testes](testes.md).
