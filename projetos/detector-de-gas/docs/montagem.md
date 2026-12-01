# Montagem — Detector de gás e temperatura

Este guia explica como alimentar o **ESP-01** em **3,3 V** usando o regulador **AMS1117**, ligar o **MQ-9** e o **DHT11**, e evitar erros comuns que impedem o boot ou queimam o módulo Wi-Fi.

> [!NOTE]
> Os arquivos editáveis completos de esquema e PCB estão em `GASKicad/` no repositório [`andreocunha/Detector_Vazamento_Gas_ESP-01_IFTTT`](https://github.com/andreocunha/Detector_Vazamento_Gas_ESP-01_IFTTT) (além de `Detector_Vazamento_Gas.fzz` e `detector.brd` no Instructables). Confira `GASKicad/GAS.sch` antes de soldar a PCB (nota: no KiCad há footprints nomeados `GAS-SENSOR-MQ2` — confirme o espaçamento dos pinos do seu módulo MQ-9).

## Ferramentas e alimentação

- Fonte **5 V estabilizada** (>= 500 mA — necessária para o aquecedor do MQ-9 e para o ESP-01).
- Gravador/adaptador **USB-UART de 3,3 V** (para programar o ESP-01 antes de encaixá-lo no circuito).
- Protoboard, jumpers e multímetro.

## Tabela de conexões

Pinos de sinal confirmados no firmware `gas_alert.ino`:

| Pino no ESP-01 | Função no firmware | Ligação externa | Observação importante |
| --- | --- | --- | --- |
| `GPIO0` | `DHT dht(0, DHT11);` | Pino `DATA` do DHT11 | Precisa estar em `HIGH` no boot normal (`LOW` coloca em modo flash) |
| `GPIO2` | `#define sensor 2` (`INPUT`) | Saída digital `DO` do módulo MQ-9 | Alarme dispara em `LOW`; verificar adaptação de 5 V → 3,3 V |
| `VCC` | Alimentação lógica | Saída **3,3 V** do AMS1117 | **Nunca ligar em 5 V** |
| `CH_PD` (`EN`) e `RST` | Habilitação do chip | Nível alto (`3,3 V`, via resistor conforme esquema) | Confirmar em `GASKicad/GAS.sch` |
| `GND` | Referência comum | `GND` da fonte 5 V, AMS1117, MQ-9 e DHT11 | Interligar todos os terras |

## Passo a passo da montagem

1. **Monte primeiro a etapa de 3,3 V:** ligue a fonte de `5 V` na entrada do regulador **AMS1117-3.3** (com capacitores de entrada e saída recomendados no esquema) e **meça a saída com o multímetro** antes de plugar o ESP-01 — ela deve marcar aproximadamente `3,3 V`.
2. **Alimente o módulo MQ-9 em 5 V:** ligue `VCC` do MQ-9 na linha de `5 V` e `GND` no terra comum (o aquecedor do MQ-9 consome cerca de `150 mA`).
3. **Proteja a entrada `GPIO2` (se a saída `DO` do MQ-9 for 5 V):** confira no esquema se há divisor resistivo ou conversor de nível lógico reduzindo o sinal `DO` de `5 V` para `<= 3,3 V` antes de ligá-lo a `GPIO2`.
4. **Ligue o DHT11:** conecte `DATA` ao `GPIO0`, `GND` ao terra comum e `VCC` aos `3,3 V` (se usar o sensor DHT11 de 4 pinos sem plaquinha, inclua resistor pull-up de `4,7 kΩ` a `10 kΩ` entre `DATA` e `3,3 V`).
5. **Conecte o ESP-01 por último**, somente após conferir toda a fiação e gravar o firmware pelo adaptador USB-UART.

## Cuidados de segurança elétrica

> [!WARNING]
> **Atenção antes de energizar:**
> - **ESP-01 é estritamente 3,3 V:** aplicar 5 V em `VCC` ou diretamente em `GPIO2` pode danificar permanentemente o ESP8266.
> - **Boot preso em `GPIO0` / `GPIO2`:** se na hora de ligar o módulo MQ-9 já estiver com `DO` em `LOW` ou o DHT11 puxar `GPIO0` para baixo, o ESP-01 não iniciará o código. Ajuste o trimpot do MQ-9 em ar limpo para garantir saída `HIGH` em repouso.
> - **Aquecimento do MQ-9:** o sensor aquece durante o uso e precisa de tempo de pré-aquecimento (*burn-in*) para estabilizar; não encoste no invólucro metálico energizado.

## Arquivos de referência

- Inventário dos arquivos KiCad, Fritzing e EAGLE em [docs/inventario.md](inventario.md).
