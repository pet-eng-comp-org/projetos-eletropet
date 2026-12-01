# Detector de gás e temperatura

Monte um monitor IoT didático com **ESP-01 (ESP8266)**, sensor de gás **MQ-9** e sensor de temperatura **DHT11** desenvolvido pelo **EletroPET** que envia alertas para o celular via webhooks quando detecta gás inflamável na faixa configurada ou temperatura igual ou superior a `40 °C`.

| Informação | Detalhe |
| --- | --- |
| Plataforma | Módulo Wi-Fi ESP-01 (ESP8266) |
| Nível sugerido | Intermediário (ESP-01, regulação 3,3 V e webhooks) |
| Demonstração em vídeo | [YouTube — Detector de Gás em funcionamento](https://www.youtube.com/watch?v=7A-mquzERpM) |
| Firmware neste repositório | [firmware/gas_alert/gas_alert.ino](firmware/gas_alert/gas_alert.ino) |
| PCB KiCad neste repositório | [hardware/pcb/GASKicad/](hardware/pcb/GASKicad/GAS.pro) |
| Tutorial no Instructables | [Instructables (PT)](https://www.instructables.com/Detector-De-Vazamento-De-G%C3%A1s-E-Altas-Temperaturas/) · [Instructables (EN)](https://www.instructables.com/Gas-Leak-and-High-Temperatures-Detector/) |
| Estado neste acervo | Em elaboração; revisão pendente · Validação técnica: Não verificado |

> [!WARNING]
> **Aviso importante de segurança:** este é um projeto educacional para aprendizado de eletrônica e IoT. Ele **não substitui** detectores comerciais certificados contra vazamento de gás ou incêndio. Não faça testes com chama aberta nem libere gás combustível em ambientes fechados.

## O que você vai precisar

- **1× Módulo Wi-Fi ESP-01 (ESP8266 — 3,3 V)** + gravador USB-UART de 3,3 V
- **1× Módulo sensor de gás MQ-9** (saída digital `DO`)
- **1× Sensor de temperatura e umidade DHT11**
- **1× Regulador de tensão AMS1117 3,3 V** (com capacitores de desacoplamento conforme esquema)
- **1× Fonte 5 V estabilizada** (>= 500 mA), protoboard, jumpers e eventual divisor de tensão para proteger `GPIO2`

Veja a lista completa em [materiais.csv](materiais.csv).

## Passo a passo para replicar

1. **Separe os componentes e o gravador:** confira todos os itens (incluindo fonte 5 V e adaptador USB-UART 3,3 V) em [materiais.csv](materiais.csv).
2. **Monte a alimentação de 3,3 V e os sensores:** ligue o regulador AMS1117, o MQ-9 (`GPIO2`) e o DHT11 (`GPIO0`) seguindo o guia e os cuidados críticos de 3,3 V vs. 5 V em [docs/montagem.md](docs/montagem.md).
3. **Configure e grave `gas_alert.ino`:** abra [firmware/gas_alert/gas_alert.ino](firmware/gas_alert/gas_alert.ino), ajuste seu Wi-Fi e sua chave de webhook (ou endpoint alternativo ao IFTTT) e grave no ESP-01 conforme [docs/software.md](docs/software.md).
4. **Teste em bancada de forma segura:** valide tensão de 3,3 V, boot do ESP-01, leitura do DHT11 e disparo do alarme usando [docs/testes.md](docs/testes.md).

## Como funciona na prática

- Ao ligar, o ESP-01 conecta ao Wi-Fi e passa a ler os sensores a cada `2,5` segundos.
- **Detecção de gás:** quando o comparador digital do módulo MQ-9 vai a nível `LOW` (conforme o limiar ajustado no trimpot da placa), o ESP-01 dispara uma única requisição de alerta (`Alerta_Gas`) até o sinal voltar a `HIGH`.
- **Alta temperatura:** quando o DHT11 mede `>= 40 °C`, o ESP-01 dispara uma única requisição de alerta (`Alerta_Fogo`) até a temperatura cair abaixo de `40 °C`.

## Dicas e pontos de atenção antes de montar

- **Atenção ao nível lógico de 5 V do MQ-9:** o MQ-9 usa aquecedor de `5 V` e normalmente gera `5 V` na saída digital `DO`, enquanto o ESP-01 aceita no máximo **`3,3 V`** nos GPIOs. Confira o esquemático em [hardware/pcb/GASKicad/GAS.sch](hardware/pcb/GASKicad/GAS.sch) e use divisor resistivo/conversor de nível antes de ligar `DO` no `GPIO2`.
- **Pinos de boot (`GPIO0` e `GPIO2`):** ambos definem o modo de boot do ESP-01 ao ligar; verifique se o sensor MQ-9 (`HIGH` em repouso) e o DHT11 não puxam esses pinos para `LOW` durante a energização.
- **Webhooks do IFTTT:** o código original envia alertas para `maker.ifttt.com`, porém o recurso Webhooks do IFTTT passou a exigir plano pago na plataforma — veja alternativas em [docs/software.md](docs/software.md).

## Referências e transparência

- [Inventário de arquivos, projeto KiCad e pendências](docs/inventario.md)
- [Créditos, fontes e situação de licenças](CREDITOS.md)

> [!NOTE]
> Validação técnica atual: **Não verificado** neste repositório até o registro dos ensaios na bancada em [docs/testes.md](docs/testes.md).

[Voltar ao catálogo](../../README.md)
