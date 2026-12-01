# Software e configuração — Display LED matriz 8×32

Este guia mostra como preparar a Arduino IDE, instalar as bibliotecas corretas, configurar suas credenciais e gravar o firmware local [DISPLAY_PET.ino](../firmware/DISPLAY_PET/DISPLAY_PET.ino) no NodeMCU ESP8266.

## 1. O que você precisa instalar

1. **Arduino IDE** (ou Arduino CLI) com suporte à placa **ESP8266** (`esp8266` via Gerenciador de Placas — selecione **NodeMCU 1.0 (ESP-12E Module)**).
2. **Bibliotecas necessárias:**
   - `FC16` (`FC16.h` e `FC16_Font.h` — biblioteca Altairis ESP8266 FC16)
   - `LedControlSPIESP8266` (`LedControlSPIESP8266.h` — controle MAX7219 via SPI de hardware no ESP8266)
   - `ESPAsyncTCP` (`ESPAsyncTCP.h`)
   - `ESPAsyncWebServer` (`ESPAsyncWebServer.h`)
   - `ESP8266WiFi.h` (já incluída no pacote de placa ESP8266)

> [!NOTE]
> Por política de licenciamento de terceiros deste repositório, os arquivos `.zip` das bibliotecas não ficam armazenados aqui. Os pacotes originais de dependência também estão anexados em `Display_LED_matriz.tar.gz` na página autenticada do tutorial no Instructables, ou podem ser obtidos pelos respectivos repositórios oficiais (Altairis `ESP8266-FC16`, `LedControlSPIESP8266`, `ESPAsyncTCP` e `ESPAsyncWebServer`) e adicionados via **Sketch → Incluir Biblioteca → Adicionar biblioteca .ZIP**.

## 2. Como abrir o código-fonte

O código já está consolidado neste repositório:

1. Clone o repositório oficial do EletroPET:
   ```bash
   git clone https://github.com/pet-eng-comp-org/projetos-eletropet.git
   ```
2. Abra o arquivo [firmware/DISPLAY_PET/DISPLAY_PET.ino](../firmware/DISPLAY_PET/DISPLAY_PET.ino) diretamente na Arduino IDE.

## 3. Configurações antes de gravar

No início de [DISPLAY_PET.ino](../firmware/DISPLAY_PET/DISPLAY_PET.ino), substitua os placeholders pelas suas credenciais locais (**nunca faça commit com sua senha real**):

```cpp
// Defina o nome e a senha da sua rede Wi-Fi local
const char *ssid = "SUA_REDE_WIFI";
const char *password = "SUA_SENHA_WIFI";

// Defina o usuário e a senha que serão pedidos ao abrir a página do painel
const char *http_username = "admin";
const char *http_password = "SUA_SENHA_PAINEL";
```

Outros parâmetros que você pode personalizar no código:

| Variável no sketch | Valor padrão | O que controla |
| --- | --- | --- |
| `csPin` | `D8` | Pino Chip Select (`CS`) da matriz MAX7219 |
| `numDisp` | `4` | Quantidade de módulos 8×8 encadeados (4 = 8×32) |
| `scrollDelay` | `150` | Velocidade da rolagem do texto em milissegundos |
| `display.setIntensity(8)` | `8` | Brilho dos LEDs (ajuste de `0` a `15`) |
| `display.setText("Ligado")` | `"Ligado"` | Mensagem inicial exibida logo após conectar ao Wi-Fi |

## 4. Como gravar e descobrir o endereço IP

1. Conecte o NodeMCU ao computador via cabo micro-USB.
2. Em **Ferramentas → Placa**, escolha **NodeMCU 1.0 (ESP-12E Module)** e selecione a porta serial correspondente.
3. Clique em **Carregar (Upload)**.
4. Após concluir a gravação, abra o **Monitor Serial** ajustado para **`115200` baud**.
5. Quando aparecer `Connecting to WiFi..` seguido de um endereço IP (ex.: `192.168.1.50`), acesse `http://<IP_EXIBIDO>/` no navegador de um dispositivo na mesma rede.

## 5. Como o código funciona por dentro

- O servidor web assíncrono (`AsyncWebServer server(80)`) protege as rotas com autenticação HTTP (`request->authenticate(http_username, http_password)`).
- A página HTML embarcada (`index_html` em `PROGMEM`) exibe cinco botões que redirecionam para:
  - `/0` → `"EM REUNIAO"`
  - `/1` → `"EM ALMOCO"`
  - `/2` → `"SALA VAZIA"`
  - `/3` → `"BEM VINDO AO PET"`
  - `/4` → `" "` (limpa a frase)
- No `loop()`, `display.update()` avança um passo da rolagem e aguarda `scrollDelay` (`150` ms).

## 6. Solução de problemas e melhorias recomendadas

- **Display não acende ao ligar sem Wi-Fi:** no `setup()`, o laço `while (WiFi.status() != WL_CONNECTED)` roda antes de `display.begin()`. Se você quiser que uma mensagem padrão apareça mesmo sem internet, mova `display.begin()` para antes do `WiFi.begin(...)`.
- **Personalizar mensagens:** edite os textos dos botões em `index_html` e os textos correspondentes em `display.setText("...")` nas rotas `/0` a `/3`.
- **Rota `/update` e pino `output = 2`:** o código original mantém uma rota auxiliar `/update?state=0|1` ligada ao GPIO `2` (LED interno do ESP8266), herdada do exemplo base do servidor assíncrono; ela não é usada pelos botões principais do painel.
