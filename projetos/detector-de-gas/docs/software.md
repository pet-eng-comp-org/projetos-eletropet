# Software e configuração — Detector de gás e temperatura

Este guia orienta como preparar a Arduino IDE, configurar suas credenciais e o webhook de alerta, e gravar o firmware local [gas_alert.ino](../firmware/gas_alert/gas_alert.ino) no **ESP-01**.

## 1. O que você precisa instalar

1. **Arduino IDE** (ou Arduino CLI) com suporte à placa **ESP8266** (selecione **Generic ESP8266 Module** no Gerenciador de Placas).
2. **Bibliotecas necessárias:**
   - `DHT sensor library` (`DHT.h`) — da Adafruit (requer `Adafruit Unified Sensor`)
   - `ESP8266WiFi.h` e `ESP8266HTTPClient.h` (já incluídas no pacote ESP8266)

## 2. Como abrir o código

O sketch já está consolidado neste repositório:

1. Clone o repositório oficial do EletroPET:
   ```bash
   git clone https://github.com/pet-eng-comp-org/projetos-eletropet.git
   ```
2. Abra o arquivo [firmware/gas_alert/gas_alert.ino](../firmware/gas_alert/gas_alert.ino) na Arduino IDE.

## 3. Configurando Wi-Fi e webhook antes de gravar

No início de [gas_alert.ino](../firmware/gas_alert/gas_alert.ino), preencha suas credenciais locais e a chave do serviço de notificação (**não faça commit com seus segredos reais**):

```cpp
char ssid[] = "SUA_REDE_WIFI";         // Nome da sua rede Wi-Fi
char password[] = "SUA_SENHA_WIFI";    // Senha da sua rede Wi-Fi

String key = "SUA_CHAVE_WEBHOOK";      // Chave secreta do serviço de alerta
String event_name1 = "Alerta_Gas";     // Nome do evento para gás
String event_name2 = "Alerta_Fogo";    // Nome do evento para alta temperatura
```

### Como funcionava a integração com IFTTT Webhooks

1. No IFTTT, o fluxo era criado com **If This → Webhooks (`Receive a web request`)** definindo os nomes de evento `Alerta_Gas` e `Alerta_Fogo`.
2. Em **Then That → Notifications**, configurava-se a mensagem enviada ao aplicativo no celular.
3. A chave secreta ficava disponível em **Webhooks → Documentation** e era copiada para a variável `key`.

> [!NOTE]
> **Sobre o IFTTT Webhooks:** atualmente, o uso de Webhooks no IFTTT exige plano pago; para replicar gratuitamente hoje, veja a opção abaixo com **ntfy.sh** (ou adapte para um bot do Telegram / servidor local na sua rede).

### Alternativa gratuita hoje: alertas no celular com ntfy.sh

Você pode receber notificações push gratuitas no celular mantendo [gas_alert.ino](../firmware/gas_alert/gas_alert.ino) praticamente igual:

1. Instale o app gratuito **ntfy** (Android/iOS) ou abra [ntfy.sh](https://ntfy.sh/) no navegador.
2. Escolha e assine um tópico único difícil de adivinhar (por exemplo, `eletropet-gas-SEU_CODIGO_ALEATORIO`), pois tópicos públicos no `ntfy.sh` não exigem senha.
3. Em sua cópia local de `gas_alert.ino`, substitua as chamadas de `sendAlarmGas()` / `sendAlarmFogo()` usando `WiFiClient` + `HTTPClient` compatível com o core ESP8266 atual:
   ```cpp
   void enviarAlertaNtfy(const String& mensagem) {
     WiFiClient client;
     HTTPClient http;
     http.begin(client, "http://ntfy.sh/SEU_TOPICO_SECRETO");
     http.addHeader("Title", "Alerta Detector de Gas EletroPET");
     http.POST(mensagem);
     http.end();
   }
   ```
   *(Lembre-se de que este continua sendo um protótipo educacional, nunca um equipamento de segurança certificado.)*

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
