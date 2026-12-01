# Software e configuração — Detector de gás e temperatura

Este guia orienta como preparar a Arduino IDE, configurar suas credenciais e o webhook de alerta, gravar `gas_alert.ino` no **ESP-01** e lidar com compatibilidades atuais.

## 1. O que você precisa instalar

1. **Arduino IDE** (ou Arduino CLI) com suporte à placa **ESP8266** (selecione **Generic ESP8266 Module** no Gerenciador de Placas).
2. **Bibliotecas necessárias:**
   - `DHT sensor library` (`DHT.h`) — da Adafruit (requer `Adafruit Unified Sensor`)
   - `ESP8266WiFi.h` e `ESP8266HTTPClient.h` (já incluídas no pacote ESP8266)

## 2. Como obter o código

Baixe `gas_alert.ino` no repositório [`andreocunha/Detector_Vazamento_Gas_ESP-01_IFTTT`](https://github.com/andreocunha/Detector_Vazamento_Gas_ESP-01_IFTTT) e salve dentro de uma pasta com o mesmo nome: `gas_alert/gas_alert.ino`.

## 3. Configurando Wi-Fi e webhook antes de gravar

No início de `gas_alert.ino`, preencha suas credenciais locais e a chave do serviço de notificação:

```cpp
char ssid[] = "SUA_REDE_WIFI";         // Nome da sua rede Wi-Fi
char password[] = "SUA_SENHA_WIFI";    // Senha da sua rede Wi-Fi

String key = "SUA_CHAVE_WEBHOOK";      // Chave secreta do serviço de alerta
String event_name1 = "Alerta_Gas";     // Nome do evento para gás
String event_name2 = "Alerta_Fogo";    // Nome do evento para alta temperatura
```

> [!NOTE]
> **Sobre o IFTTT Webhooks:** no tutorial original (2020), o `README.md` do repositório mostra o passo a passo para criar uma *applet* **Webhooks → Notifications** gratuita no IFTTT. Atualmente, o uso de Webhooks no IFTTT requer plano pago; para replicar sem custo, você pode substituir as URLs em `sendAlarmGas()` e `sendAlarmFogo()` por outro serviço compatível (como ntfy.sh, bot do Telegram ou um servidor local na sua rede).

## 4. Como gravar no ESP-01

1. Encaixe o ESP-01 em um **gravador USB-UART de 3,3 V** em modo de gravação (`GPIO0` conectado ao `GND` durante a energização/reset).
2. Na Arduino IDE, vá em **Ferramentas → Placa** e selecione **Generic ESP8266 Module**.
3. Clique em **Carregar (Upload)**.
4. Após gravar, desconecte `GPIO0` do `GND` (ou mude a chave do gravador para modo UART/execução), abra o **Monitor Serial** a **`115200` baud** e confira a conexão Wi-Fi e o IP exibido.

## 5. Como o código funciona

- A cada `2500` ms, o `loop()` verifica `digitalRead(2)` (saída digital do MQ-9):
  - Quando vai a `LOW` e `flagGas == 0`, marca `flagGas = 1` e chama `sendAlarmGas()`.
  - Quando volta a `HIGH`, zera `flagGas = 0` para permitir novos alertas futuros.
- Em seguida, lê a temperatura via `dht.readTemperature()`:
  - Se retornar `NaN`, imprime falha no serial e aguarda o próximo ciclo.
  - Se `t >= 40` e `flagFogo == 0`, marca `flagFogo = 1` e chama `sendAlarmFogo()`; quando `t < 40`, zera `flagFogo = 0`.

## 6. Solução de problemas ao compilar em versões atuais

- **Erro de compilação em `http.begin("http://...")`:** versões mais novas do core `esp8266` exigem passar um `WiFiClient` antes da URL:
  ```cpp
  WiFiClient client;
  HTTPClient http;
  http.begin(client, "http://maker.ifttt.com/trigger/" + event_name1 + "/with/key/" + key);
  ```
- **Queda de Wi-Fi:** no código original, `WiFi.begin(...)` só roda no `setup()`. Se o roteador reiniciar, o ESP-01 precisará ser reiniciado (ou receber uma checagem `WiFi.status() != WL_CONNECTED` no `loop()`).
