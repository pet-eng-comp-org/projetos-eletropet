# Montagem — Contador de pessoas

Este guia mostra como ligar os dois sensores infravermelhos e o sensor DHT11 ao **NodeMCU ESP8266** e posicioná-los corretamente para detectar direção de passagem.

> [!NOTE]
> O projeto inclui o arquivo Fritzing `ContadorDePessoas.fzz` (disponível no repositório externo e nos anexos do Instructables) e a placa `sensorpessoas.brd`. Confira o `.fzz` para confirmar se os módulos IR são alimentados em `3V3` ou `VIN`/`VU` (5 V).

## Ferramentas e alimentação

- Protoboard, cabos jumper macho-fêmea / macho-macho e cabo micro-USB de dados.
- Multímetro para conferir tensão e ausência de curto-circuito.
- Alimentação: 5 V via micro-USB do NodeMCU (ou fonte regulada se usar a PCB).

## Tabela de conexões

Pinos extraídos diretamente de `websocket_nodemcu/websocket_nodemcu.ino`:

| Pino no NodeMCU | GPIO (ESP8266) | Componente | Pino no módulo | Função |
| --- | --- | --- | --- | --- |
| `D6` | `GPIO12` | Sensor IR 1 (`Sensor1`) | `OUT` (digital) | Detecta passagem 1 (`LOW` quando há obstáculo) |
| `D7` | `GPIO13` | Sensor IR 2 (`Sensor2`) | `OUT` (digital) | Detecta passagem 2 (`LOW` quando há obstáculo) |
| `D3` | `GPIO0` | Sensor DHT11 | `DATA` | Leitura de temperatura e umidade (`DHT dht(0, DHT11);`) |
| `3V3` (ou `VIN`/`VU`) | — | Sensores IR e DHT11 | `VCC` | **Confirmar no `.fzz`** e no módulo (preferir 3,3 V se o módulo aceitar) |
| `GND` | — | Sensores IR e DHT11 | `GND` | Terra comum obrigatório |

## Passo a passo da montagem

1. **Encaixe o NodeMCU na protoboard** deixando acesso livre aos pinos `D3`, `D6`, `D7`, `3V3` e `GND`.
2. **Conecte o terra (`GND`)** aos dois sensores IR e ao DHT11.
3. **Ligue os sinais dos sensores:**
   - Saída digital do Sensor IR 1 → `D6`
   - Saída digital do Sensor IR 2 → `D7`
   - Pino de dados do DHT11 → `D3` (`GPIO0`) — se usar o componente DHT11 avulso de 4 pinos, adicione um resistor pull-up de `4,7 kΩ` a `10 kΩ` entre `DATA` e `VCC`.
4. **Ligue a alimentação (`VCC`)** conforme a tensão suportada pelos módulos (confira o alerta abaixo antes de ligar 5 V!).
5. **Posicione os dois sensores IR lado a lado** na bancada ou no batente da porta, espaçados de alguns centímetros na horizontal e na mesma altura, de modo que quem entra acione `Sensor1` primeiro e depois `Sensor2`.
6. **Ajuste a sensibilidade** nos trimpots azuis de cada módulo IR até que o LED indicador acenda apenas quando um objeto/pessoa passar dentro da distância desejada.

## Cuidados de segurança elétrica

> [!WARNING]
> **Leia antes de energizar:**
> - **Proteja os pinos de 3,3 V do NodeMCU:** módulos IR com comparador LM393 normalmente entregam sinal `HIGH` igual à tensão `VCC`. Se você alimentar os sensores com `5 V`, faça um divisor resistivo (ex.: `1 kΩ` + `2 kΩ`) ou use conversor de nível lógico nas entradas `D6` e `D7` — ou verifique primeiro se os módulos funcionam bem alimentados diretamente em `3V3`.
> - **Cuidado com `D3` (`GPIO0`) no boot:** `GPIO0` participa da escolha do modo de inicialização do ESP8266. Se o circuito do DHT11 puxar `D3` para nível baixo na hora em que a placa liga, o NodeMCU pode falhar ao iniciar. Em montagens novas, vale testar em bancada ou avaliar mover o DHT11 para `D5` (`GPIO14`).

## Arquivos de referência

- Esquema Fritzing `ContadorDePessoas.fzz` e placa `sensorpessoas.brd` listados em [docs/inventario.md](inventario.md).
