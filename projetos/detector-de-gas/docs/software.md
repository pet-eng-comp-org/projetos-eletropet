# Software — Detector de gás e temperatura

## Fonte consultada

- [`gas_alert.ino`](https://github.com/andreocunha/Detector_Vazamento_Gas_ESP-01_IFTTT/blob/master/gas_alert.ino) no repositório `andreocunha/Detector_Vazamento_Gas_ESP-01_IFTTT` (commit `a3b6b64201b0e1e0f4c79d3b0bb1baece15e3e75`, blob SHA `dfb8b90d182e2f8d2e7f85ac02b1d9a1ee7ec046`).
- Tutorial de configuração do IFTTT no `README.md` do mesmo repositório (blob SHA `3fea906470e0c77ff83d10903440a9616b63b086`).

O código não foi incorporado para `firmware/` nesta etapa.

## Dependências identificadas no sketch

| Cabeçalho | Finalidade | Versão validada |
| --- | --- | --- |
| `ESP8266WiFi.h` | Conexão Wi-Fi em modo `WIFI_STA` | Core ESP8266 pendente |
| `ESP8266HTTPClient.h` | Requisição HTTP GET para webhook IFTTT | Core ESP8266 pendente |
| `DHT.h` (Adafruit DHT sensor library) | Leitura de temperatura no DHT11 (`GPIO0`) | Pendente |

> **Nota de compatibilidade:** `gas_alert.ino` utiliza a assinatura legada `http.begin(url)` (linhas 55 e 66). Em versões mais recentes do core `esp8266` para Arduino, `ESP8266HTTPClient::begin(String)` foi depreciado ou removido em favor de `http.begin(wifiClient, url)`. A compilação atual não foi testada.

## Configurações e parâmetros identificados

| Parâmetro | Valor no código original | Observação |
| --- | --- | --- |
| Monitor serial | `115200` baud | — |
| Pino do sensor de gás | `2` (`GPIO2`) | Entrada digital; dispara alarme em `LOW` |
| Pino do DHT11 | `0` (`GPIO0`) | Tipo `DHT11`; dispara alarme quando `t >= 40` °C |
| Intervalo de leitura | `2500` ms | `delay(2500)` no início do `loop()` |
| Credenciais Wi-Fi | `ssid`, `password` (mascarados com `*` na origem) | Isolar em `secrets.h` local ignorado pelo Git |
| IFTTT Webhooks | `key`, `event_name1 = "Alerta_Gas"`, `event_name2 = "Alerta_Fogo"` | Requisição para `http://maker.ifttt.com/trigger/<evento>/with/key/<key>` |

## Roteiro de preparação — ainda não executado

1. Definir com a comissão a importação ou manutenção externa de `gas_alert.ino` (na futura pasta `firmware/gas_alert/gas_alert.ino`).
2. Instalar Arduino IDE/CLI, pacote de placa `esp8266` (Generic ESP8266 Module) e biblioteca `DHT`, registrando as versões exatas.
3. Separar `ssid`, `password` e `key` do IFTTT em arquivo local ignorado pelo Git (`.gitignore` já ignora `secrets.h`).
4. Avaliar a migração do endpoint IFTTT Webhooks (atualmente pago no IFTTT e via HTTP simples) para solução local ou HTTPS institucional, se necessário.
5. Compilar, gravar com adaptador USB-UART de 3,3 V e executar o plano em [testes](testes.md).
