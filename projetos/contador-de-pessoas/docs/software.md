# Software e configuração — Contador de pessoas

Este projeto tem **três partes de software** já consolidadas neste repositório: um **servidor Node.js** ([software/websocket_web_page/index.js](../software/websocket_web_page/index.js)), uma **página web** ([public/](../software/websocket_web_page/public/index.html)) e o **firmware do NodeMCU** ([firmware/websocket_nodemcu/websocket_nodemcu.ino](../firmware/websocket_nodemcu/websocket_nodemcu.ino)).

## 1. O que você precisa instalar

- **Para o servidor web (seu computador ou servidor local):**
  - [Node.js](https://nodejs.org/) e `npm`
  - Dependências declaradas em [package.json](../software/websocket_web_page/package.json): `express` (`^4.17.1`), `ws` (`^7.4.1`) e `nodemon` (`^2.0.6`).
- **Para o NodeMCU (Arduino IDE ou Arduino CLI):**
  - Pacote de placa **ESP8266** (selecione **NodeMCU 1.0 (ESP-12E Module)**)
  - Bibliotecas Arduino:
    - `DHT sensor library` (`DHT.h`) — da Adafruit (requer `Adafruit Unified Sensor`)
    - `NTPClient` (`NTPClient.h`) — sincroniza data/hora via `pool.ntp.org`
    - `WebSockets` (`WebSocketsClient.h`) — de Markus Sattler / Links2004
    - `ESP8266WiFi.h` e `WiFiUdp.h` (já vêm no pacote ESP8266)

## 2. Como obter o código

Clone o repositório oficial do EletroPET:

```bash
git clone https://github.com/pet-eng-comp-org/projetos-eletropet.git
```

Os arquivos deste projeto estão em:
- `projetos/contador-de-pessoas/software/websocket_web_page/` → servidor Node.js e frontend web
- `projetos/contador-de-pessoas/firmware/websocket_nodemcu/websocket_nodemcu.ino` → firmware do NodeMCU

## 3. Passo A — Subir o servidor e a página web localmente

1. Entre na pasta [software/websocket_web_page/](../software/websocket_web_page/) e instale os pacotes:
   ```bash
   cd projetos/contador-de-pessoas/software/websocket_web_page
   npm install
   ```
2. O arquivo [public/index.js](../software/websocket_web_page/public/index.js) já foi adaptado para conectar automaticamente ao mesmo host e porta em que a página for aberta (`window.location.host`).
3. Inicie o servidor:
   ```bash
   node index.js
   ```
   O terminal deve exibir `listening on port 4000`. Abra `http://localhost:4000` no navegador para confirmar que a página **Sala PET** carrega. Descubra também o IP local desse computador na rede Wi-Fi (ex.: com `ip a` ou `ipconfig`).

## 4. Passo B — Configurar e gravar o firmware no NodeMCU

Abra [firmware/websocket_nodemcu/websocket_nodemcu.ino](../firmware/websocket_nodemcu/websocket_nodemcu.ino) e ajuste **dois blocos** antes de gravar:

1. **Coloque o nome e a senha da sua rede Wi-Fi local** (sem subir sua senha para o Git):
   ```cpp
   const char *ssid = "SUA_REDE_WIFI";
   const char *password = "SUA_SENHA_WIFI";
   ```
2. **Aponte o IP para o computador onde `node index.js` está rodando:**
   ```cpp
   // Troque 192.168.0.100 pelo IP real do servidor na sua rede local:
   webSocket.begin("192.168.0.100", 4000, "/");
   ```
3. Conecte o NodeMCU via USB, selecione a placa **NodeMCU 1.0 (ESP-12E Module)** na Arduino IDE, grave o código e abra o **Monitor Serial** em **`115200` baud**.

## 5. Como a comunicação funciona

- O firmware consulta a hora no servidor NTP (`utcOffsetInSeconds = -10800`, horário de Brasília).
- Quando ocorre uma passagem (`contaPessoas()`) ou muda a temperatura/umidade (`verificaAlteracaoDados()`), o NodeMCU envia via WebSocket a linha CSV:
  ```text
  25.00,60.00,Terça - 14:35:07,3
  ```
- O servidor [index.js](../software/websocket_web_page/index.js) guarda essa string em `dados` e envia para todas as páginas web conectadas a cada `100` ms.

## 6. Solução de problemas e melhorias recomendadas

- **Espere alguns segundos na obstrução dos sensores:** na função `contaPessoas()`, existe um `while (1)` aguardando a conclusão da passagem. Se você bloquear os dois sensores juntos por muito tempo sem soltar, o watchdog (WDT) do ESP8266 pode reiniciar a placa. Adicionar `yield();` dentro do `while (1)` resolve esse risco.
- **Conexão WebSocket caindo:** no código original, `webSocket.loop()` só é chamado quando há mudança de dados; mover `webSocket.loop()` para rodar livremente no `loop()` mantém o *handshake* e o *heartbeat* do WebSocket muito mais estáveis.
- **Limpeza de conexões no servidor:** em `index.js`, o `setInterval` dentro de `wss.on('connection')` não é encerrado quando o navegador fecha a aba; adicionar `ws.on('close', () => clearInterval(timer))` evita acúmulo de memória em uso prolongado.
