# Plano e registro de testes — Contador de pessoas

Estado inicial: **não executado**. A leitura dos códigos-fonte e o vídeo do tutorial original não substituem testes atuais.

## Ambiente a registrar

- Data, responsável e revisor: pendentes.
- Revisão de firmware, backend e circuito: pendentes.
- Placa, fonte e sensores utilizados: pendentes.
- Versões de Arduino IDE/CLI, core ESP8266, bibliotecas (`DHT`, `NTPClient`, `WebSocketsClient`) e Node.js: pendentes.
- Endereço de servidor WebSocket de teste (sem expor senhas Wi-Fi): pendente.

| ID | Procedimento | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Instalar dependências do backend e iniciar `index.js` localmente | Servidor HTTP/WebSocket escutando na porta configurada sem erros | Não executado | Pendente | — |
| T02 | Compilar `websocket_nodemcu.ino` para NodeMCU ESP8266 | Compilação concluída; registrar avisos | Não executado | Pendente | — |
| T03 | Conectar ao Wi-Fi, sincronizar NTP e conectar ao servidor WebSocket local | Serial exibe IP local, `[WSc] Conectado` e horário válido | Não executado | Pendente | — |
| T04 | Verificar leitura de temperatura e umidade do DHT11 no serial e na página web | Valores coerentes atualizados quando há variação | Não executado | Pendente | — |
| T05 | Simular passagem `Sensor1` → `Sensor2` (entrada) | `qtdPessoas` incrementa em 1 e reflete na interface web | Não executado | Pendente | — |
| T06 | Simular passagem `Sensor2` → `Sensor1` (saída) com contagem > 0 e com contagem = 0 | Decrementa em 1 quando > 0 e não fica negativo quando = 0 | Não executado | Pendente | — |
| T07 | Obstruir ambos os sensores IR por > 5 s | Verificar se o `while (1)` causa reset por watchdog (WDT) do ESP8266 | Não executado | Pendente | — |
| T08 | Abrir e fechar múltiplas abas do navegador | Verificar estabilidade do servidor e consumo de recursos (`setInterval`) | Não executado | Pendente | — |
| T09 | Desconectar e restabelecer rede Wi-Fi ou servidor WebSocket | Caracterizar reconexão automática após 2 s e eventual perda de contagem | Não executado | Pendente | — |

Atualizar o README principal do projeto e o catálogo somente após registrar evidências nesta tabela.
