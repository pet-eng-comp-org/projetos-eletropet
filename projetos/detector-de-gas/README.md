# Detector de gás e temperatura

Projeto residencial e didático com ESP-01 (ESP8266) que monitora presença de gases inflamáveis/monóxido de carbono via módulo MQ-9 e temperatura ambiente via sensor DHT11, disparando notificações para celular por meio de webhooks do IFTTT.

| Campo | Estado |
| --- | --- |
| Documentação | Em elaboração; revisão pendente |
| Validação técnica | Não verificado |
| Responsável atual | A definir pelo EletroPET |
| Preparação documental | 01/12/2026 |
| Plataforma | Módulo Wi-Fi ESP-01 (ESP8266) |
| Fontes locais de firmware/CAD | Ainda não importadas |

> [!WARNING]
> **Aviso de segurança:** este é um projeto acadêmico/didático sem certificação metrológica ou de segurança contra incêndio e vazamentos. **Não deve substituir** detectores comerciais certificados em ambientes críticos ou residenciais.

## Navegação

- [Materiais](materiais.csv)
- [Montagem e segurança elétrica](docs/montagem.md)
- [Software, firmware e IFTTT](docs/software.md)
- [Plano e registro de testes](docs/testes.md)
- [Inventário de arquivos e pendências](docs/inventario.md)
- [Créditos e fontes](CREDITOS.md)

## Funcionamento identificado

Pela leitura direta de `gas_alert.ino` no repositório [`andreocunha/Detector_Vazamento_Gas_ESP-01_IFTTT`](https://github.com/andreocunha/Detector_Vazamento_Gas_ESP-01_IFTTT):

1. No `setup()`, o ESP-01 inicia comunicação serial a `115200` baud, inicializa o sensor DHT11 em `GPIO0` e configura `GPIO2` como entrada digital para o módulo MQ-9, conectando-se em modo estação (`WIFI_STA`) à rede configurada.
2. No `loop()`, a cada `2500` ms o firmware lê a saída digital do MQ-9 (`digitalRead(2)`): quando o pino vai a `LOW` e `flagGas == 0`, executa `sendAlarmGas()` para disparar o evento `Alerta_Gas` no IFTTT e evita reenvios repetidos enquanto o sinal permanecer em `LOW`.
3. Em seguida lê a temperatura do DHT11 (`dht.readTemperature()`): se a leitura for válida e `t >= 40` °C com `flagFogo == 0`, executa `sendAlarmFogo()` para disparar o evento `Alerta_Fogo` no IFTTT; quando `t < 40` °C, limpa `flagFogo`.

Não houve compilação, calibração do sensor MQ-9 nem teste físico nesta etapa.

## Como avançar para a reprodução

1. Definir com a comissão a licença e a política de consolidação de `andreocunha/Detector_Vazamento_Gas_ESP-01_IFTTT` (incluindo os arquivos KiCad em `GASKicad/`).
2. Inspecionar `Detector_Vazamento_Gas.fzz`, `detector.brd` e `GASKicad/GAS.sch` para confirmar a alimentação de 5 V vs. 3,3 V, divisor resistivo/proteção de `GPIO2` e resistores de pull-up de boot no ESP-01.
3. Atualizar a API de `ESP8266HTTPClient` (se compilar em cores recentes), isolar `ssid`, `password` e `key` do IFTTT em arquivo local ignorado pelo Git e avaliar alternativa ao IFTTT Webhooks (atualmente recurso pago no IFTTT).
4. Executar testes em bancada em ambiente controlado e registrar os resultados em [testes](docs/testes.md).

## Limitações e riscos identificados por leitura

- **Pinos de boot do ESP-01 (`GPIO0` e `GPIO2`):** o projeto usa `GPIO0` para o DHT11 e `GPIO2` para o MQ-9; ambos precisam estar em nível `HIGH` durante o reset/energização para que o ESP-01 execute o firmware da flash normalmente.
- **Compatibilidade de tensão (5 V vs. 3,3 V) e aquecedor do MQ-9:** o regulador AMS1117 alimenta o ESP-01 em 3,3 V, mas o MQ-9 requer alimentação de 5 V para seu elemento aquecedor e pode apresentar saída digital em 5 V; a ligação direta em `GPIO2` sem adaptação de nível coloca o ESP8266 em risco.
- **Dependência de serviço externo (IFTTT Webhooks):** os alertas dependem de acesso à internet, da conta/chave no IFTTT (cujo recurso Webhooks passou a exigir plano pago na plataforma) e usam HTTP sem criptografia (`http://maker.ifttt.com/...`).
- **Leitura exclusivamente digital do MQ-9:** como o ESP-01 não expõe o pino ADC facilmente, o firmware usa o comparador digital do módulo MQ-9 (limiar ajustado apenas pelo trimpot da placa), sem calibração quantitativa de ppm nem compensação térmica/pré-aquecimento no código.
- **Sem tratamento de queda de Wi-Fi no `loop()`:** a conexão Wi-Fi é feita apenas no `setup()`.

## Pendências prioritárias

- [ ] Auditar licenças do repositório externo (inclusive modelos 3D importados em `GASKicad/`).
- [ ] Conferir esquemático (`GAS.sch`, `Detector_Vazamento_Gas.fzz` e `detector.brd`) quanto a proteção de 3,3 V e boot do ESP-01.
- [ ] Atualizar `gas_alert.ino` para usar `secrets.h` (ou equivalente) e verificar compatibilidade com core ESP8266 atual.
- [ ] Definir alternativa de notificação caso o IFTTT Webhooks não esteja disponível.
- [ ] Executar testes de bancada (comportamento sem rede, leitura DHT11 e disparo seguro do MQ-9).

[Voltar ao catálogo](../../README.md)
