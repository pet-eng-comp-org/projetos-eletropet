# Roteiro e registro de testes — Detector de gás e temperatura

Siga os passos abaixo na bancada, **sem utilizar chama aberta nem liberar gás inflamável livremente**.

> [!NOTE]
> Estado atual no acervo: **não executado / pendente**. Preencha com as versões e medições obtidas na sua montagem.

## Ambiente do teste (preencha ao executar)

- Data, responsável e revisor: pendentes.
- Revisão do firmware (`gas_alert.ino`), circuito e fonte 5 V: pendentes.
- Versão da Arduino IDE/CLI, core `esp8266` e biblioteca `DHT`: pendentes.
- Endpoint de notificação usado (sem expor chaves reais): pendente.

| ID | O que testar | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Compilar `gas_alert.ino` para `Generic ESP8266 Module` | Compilação concluída (anotar se precisou atualizar `http.begin`) | Não executado | Pendente | — |
| T02 | Medir saída do AMS1117 e sinal `DO` do MQ-9 **antes** de plugar o ESP-01 | Saída regulada em `~3,3 V` e sinal em `GPIO2` limitado a `<= 3,3 V` | Não executado | Pendente | — |
| T03 | Ligar o circuito e acompanhar Monitor Serial (`115200` baud) | ESP-01 faz boot normal, conecta ao Wi-Fi e exibe IP | Não executado | Pendente | — |
| T04 | Verificar leitura do DHT11 em temperatura ambiente | Sem mensagens de falha (`Falha ao ler a temperatura...`) | Não executado | Pendente | — |
| T05 | Simular elevação controlada de temperatura (`>= 40 °C`) | `sendAlarmFogo()` dispara uma única vez até voltar abaixo de `40 °C` | Não executado | Pendente | — |
| T06 | Simular nível `LOW` seguro na entrada do sensor de gás em bancada | `sendAlarmGas()` dispara uma única vez enquanto `LOW` persistir | Não executado | Pendente | — |
| T07 | Desligar temporariamente o roteador Wi-Fi | Registrar comportamento e necessidade de reinício | Não executado | Pendente | — |

Atualize o `README.md` e o catálogo principal apenas após registrar as evidências reais nesta tabela.
