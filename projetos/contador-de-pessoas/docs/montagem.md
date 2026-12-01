# Montagem — Contador de pessoas

Estado: **em elaboração; aguardando inspeção de `ContadorDePessoas.fzz` e `sensorpessoas.brd`**. Não utilizar esta página isoladamente como instrução final sem conferir a alimentação dos módulos.

## Referências

- Tutoriais originais: [PT](https://www.instructables.com/Contador-De-Pessoas/) e [EN](https://www.instructables.com/People-Counter/).
- Esquema Fritzing referenciado: `ContadorDePessoas.fzz` (presente também em `Fritzing/ContadorDePessoas.fzz` no repositório `andreocunha/Contador_de_Pessoas`).
- Placa referenciada: `sensorpessoas.brd` (EAGLE CAD).

## Conexões identificadas pelo firmware

As conexões abaixo foram extraídas diretamente de `websocket_nodemcu/websocket_nodemcu.ino` (commit `762e9d1d0cd9`):

| Origem (NodeMCU) | GPIO (ESP8266) | Destino | Sinal / Função | Evidência e observação |
| --- | --- | --- | --- | --- |
| `D6` | `GPIO12` | Sensor IR 1 (`Sensor1`) | Entrada digital (`INPUT`) | Declarado em `#define Sensor1 D6`; sinal ativo em nível `0` (`LOW`) |
| `D7` | `GPIO13` | Sensor IR 2 (`Sensor2`) | Entrada digital (`INPUT`) | Declarado em `#define Sensor2 D7`; sinal ativo em nível `0` (`LOW`) |
| `D3` | `GPIO0` | Sensor DHT11 (`DATA`) | Dados 1-wire proprietário | Declarado em `DHT dht(0, DHT11);`; confirmar no `.fzz` se o pino `0` corresponde a `D3` (`GPIO0`) |
| `3V3` / `VIN` / `VU` | — | VCC dos sensores IR e DHT11 | Alimentação | **A confirmar** no esquema Fritzing e nos módulos físicos |
| `GND` | — | GND dos sensores IR e DHT11 | Referência comum (terra) | Obrigatório interligar todos os terras |

## Posicionamento físico dos sensores IR

Para que `contaPessoas()` diferencie entrada e saída, os dois sensores reflexivos infravermelhos (`Sensor1` e `Sensor2`) devem ser posicionados lado a lado no vão de passagem (com pequena separação horizontal), de forma que a pessoa acione um sensor imediatamente antes do outro conforme o sentido do deslocamento.

## Cuidados de segurança elétrica (a conferir antes de energizar)

1. **Tensão lógica de 3,3 V no NodeMCU vs. módulos IR de 5 V:** os GPIOs do ESP8266 trabalham em **3,3 V** e não são garantidamente tolerantes a 5 V contínuos. Muitos módulos IR reflexivos (como baseados no comparador LM393) entregam saída `HIGH` próxima da tensão de alimentação `VCC`. Se os sensores forem alimentados em **5 V**, é necessário verificar se eles operam corretamente em **3,3 V** ou incluir divisor resistivo / conversor de nível lógico nas entradas `D6` e `D7`.
2. **Pino de boot (`GPIO0` / `D3`) no DHT11:** `GPIO0` define o modo de gravação (flash) do ESP8266 durante o reset/boot. Se o resistor de pull-up ou o circuito do DHT11 mantiver `GPIO0` em nível baixo no momento da energização, o NodeMCU não iniciará o firmware normalmente. Conferir a conveniência de migrar o DHT11 para outro GPIO livre (como `D5` / `GPIO14`) em revisões futuras.
3. **Pull-up do DHT11:** se for usado o sensor DHT11 avulso (4 pinos) em vez do módulo (3 pinos), é necessário resistor de pull-up (tipicamente 4,7 kΩ a 10 kΩ) entre `DATA` e `VCC`.
4. **Conferência pré-energização:** medir continuidade entre `VCC` e `GND` antes de ligar o cabo USB ou fonte externa.

## Roteiro para concluir a montagem documentada

1. Abrir `ContadorDePessoas.fzz` no Fritzing e exportar imagem legível para `hardware/esquemas/`.
2. Inspecionar `sensorpessoas.brd` e confirmar o regulador/alimentação e a tensão enviada aos sensores.
3. Atualizar `materiais.csv` com fonte, conectores, cabos e suporte mecânico da porta.
4. Montar em protoboard, conferir tensões em `D6`, `D7` e `D3` com multímetro e registrar os resultados em [testes](testes.md).
