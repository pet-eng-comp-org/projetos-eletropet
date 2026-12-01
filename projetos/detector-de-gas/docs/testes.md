# Plano e registro de testes — Detector de gás e temperatura

Estado inicial: **não executado**. A demonstração em vídeo do tutorial original não comprova validação atual nem substitui testes de segurança.

## Ambiente a registrar

- Data, responsável e revisor: pendentes.
- Revisão de firmware, circuito e fonte de alimentação: pendentes.
- Versão da Arduino IDE/CLI, core `esp8266` e biblioteca `DHT`: pendentes.
- Serviço de webhook utilizado no teste (sem expor chaves reais): pendente.

| ID | Procedimento | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Compilar `gas_alert.ino` para `Generic ESP8266 Module` | Compilação concluída (registrar necessidade de ajuste em `http.begin`) | Não executado | Pendente | — |
| T02 | Conferir regulador AMS1117 e nível lógico em `GPIO0`/`GPIO2` antes de acoplar o ESP-01 | Saída regulada em ~3,3 V e sinais nos GPIOs dentro do limite de 3,3 V | Não executado | Pendente | — |
| T03 | Energizar ESP-01 e monitorar boot na serial a `115200` baud | Boot normal sem travar em modo flash; conexão Wi-Fi e IP exibido | Não executado | Pendente | — |
| T04 | Verificar leituras do DHT11 em temperatura ambiente | Leituras válidas (sem mensagem de falha `isnan(t)`) | Não executado | Pendente | — |
| T05 | Simular condição de temperatura `>= 40` °C de forma controlada (ex.: ar quente controlado ou simulação em bancada) | `flagFogo` aciona `sendAlarmFogo()` uma única vez até temperatura cair abaixo de 40 °C | Não executado | Pendente | — |
| T06 | Simular nível `LOW` no pino de detecção de gás (em bancada, sem gás inflamável livre) | `flagGas` aciona `sendAlarmGas()` uma única vez enquanto `LOW` persistir | Não executado | Pendente | — |
| T07 | Desconectar Wi-Fi após inicialização | Caracterizar ausência de reconexão automática no `loop()` | Não executado | Pendente | — |

Atualizar o README e o catálogo apenas após registrar evidências nesta tabela.
