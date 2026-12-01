# Montagem — Detector de gás e temperatura

Estado: **em elaboração; aguardando inspeção de `Detector_Vazamento_Gas.fzz`, `detector.brd` e `GASKicad/GAS.sch`**. Não energizar o ESP-01 sem validar os níveis de tensão descritos abaixo.

## Referências

- Tutoriais originais: [PT](https://www.instructables.com/Detector-De-Vazamento-De-G%C3%A1s-E-Altas-Temperaturas/) e [EN](https://www.instructables.com/Gas-Leak-and-High-Temperatures-Detector/).
- Esquemáticos e PCBs referenciados: `Detector_Vazamento_Gas.fzz`, `detector.brd` e pasta `GASKicad/` em `andreocunha/Detector_Vazamento_Gas_ESP-01_IFTTT` (observação: no repositório KiCad há footprints nomeados `GAS-SENSOR-MQ2.kicad_mod` e modelos 3D `mq135`, devendo-se confirmar compatibilidade mecânica e pinagem com o módulo MQ-9).

## Conexões identificadas pelo firmware

As ligações lógicas extraídas de `gas_alert.ino` (commit `a3b6b64201b0`) são:

| Origem (ESP-01) | GPIO | Destino | Sinal / Função | Evidência e observação |
| --- | --- | --- | --- | --- |
| `GPIO0` | `GPIO0` | DHT11 (`DATA`) | Leitura de temperatura | Declarado em `DHT dht(0, DHT11);` |
| `GPIO2` | `GPIO2` | Módulo MQ-9 (`DO` / digital) | Entrada digital (`INPUT`) | Declarado em `#define sensor 2`; nível `LOW` indica detecção de gás |
| `VCC` | — | Saída 3,3 V do AMS1117 | Alimentação lógica ESP-01 | ESP-01 opera exclusivamente em **3,3 V** |
| `GND` | — | GND da fonte, AMS1117, MQ-9 e DHT11 | Referência comum | Interligar todos os terras |
| `CH_PD` (`EN`), `RST` | — | Rede de habilitação | Controle de boot | **A confirmar** no esquema (devem estar em nível alto em operação normal) |

## Cuidados de segurança elétrica (críticos antes de energizar)

1. **Tensão máxima no ESP-01 (3,3 V):** os pinos do ESP-01 **não são tolerantes a 5 V**. O módulo MQ-9 normalmente requer **5 V** para o aquecedor interno (`~150 mA`) e seu comparador LM393 gera nível `HIGH` próximo de 5 V na saída `DO`. Antes de montar, verificar no esquema (`GAS.sch` / `.fzz`) se há divisor resistivo ou conversor de nível entre `DO` do MQ-9 e `GPIO2` — nunca aplicar 5 V diretamente em `GPIO2` ou `VCC` do ESP-01.
2. **Restrições de boot em `GPIO0` e `GPIO2`:** no ESP-01, se `GPIO0` estiver em `LOW` durante o reset/energização, o módulo entra em modo de gravação (UART boot); se `GPIO2` estiver em `LOW`, o boot também pode falhar. Verificar se o estado em repouso do MQ-9 (`HIGH`) e do DHT11 garante boot estável.
3. **Estabilidade do AMS1117 e fonte:** o regulador linear AMS1117-3.3 requer capacitores de entrada e saída adequados e dissipação compatível para suportar picos de corrente do Wi-Fi do ESP8266 (> 250 mA em transmissão) sem queda de tensão.
4. **Aquecimento do sensor MQ-9:** o MQ-9 possui elemento aquecedor resistivo que aquece durante a operação e exige tempo de estabilização (*burn-in* / pré-aquecimento) para leituras consistentes; não tocar no invólucro metálico após energizado e não testar com chama aberta ou liberação insegura de gás inflamável.

## Roteiro para concluir a montagem documentada

1. Abrir `GASKicad/GAS.sch`, `Detector_Vazamento_Gas.fzz` e `detector.brd`, exportando esquema legível para `hardware/esquemas/`.
2. Confirmar as conexões completas de `CH_PD`, `RST`, alimentação do DHT11, capacitores do AMS1117 e eventual divisor de tensão no MQ-9.
3. Validar continuidade e tensões da saída de 3,3 V do AMS1117 com o ESP-01 desconectado antes da primeira energização.
4. Gravar o firmware usando gravador USB-UART de 3,3 V e executar os testes em [testes](testes.md).
