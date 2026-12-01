# Sensor de ré

Simulador didático de sensor de estacionamento automotivo com Arduino Uno, sensor ultrassônico HC-SR04, display LCD 16×2, quatro LEDs indicadores por faixa de distância e buzzer piezoelétrico.

| Campo | Estado |
| --- | --- |
| Documentação | Em elaboração; revisão pendente |
| Validação técnica | Não verificado |
| Responsável atual | A definir pelo EletroPET |
| Preparação documental | 01/12/2026 |
| Plataforma | Arduino Uno (simulado originalmente no Tinkercad) |
| Fontes locais de firmware/esquema | Ainda não importadas |

## Navegação

- [Materiais](materiais.csv)
- [Montagem e pinagem](docs/montagem.md)
- [Software e limitações do sketch](docs/software.md)
- [Plano e registro de testes](docs/testes.md)
- [Inventário de arquivos e pendências](docs/inventario.md)
- [Créditos e fontes](CREDITOS.md)

## Funcionamento identificado

Pela leitura direta de `Código_SensorPET.ino` no repositório [`BellaGratts/SensorDeRe`](https://github.com/BellaGratts/SensorDeRe):

1. O sensor ultrassônico HC-SR04 (`gatilho = 9`, `echo = 8`) mede o tempo de ida e volta do pulso sonoro com `pulseIn(echo, HIGH)` e calcula a distância em centímetros (`cm = tempo / 29.4 / 2`).
2. A função `ligarLED(int cm)` acende apenas um dos quatro LEDs conforme a faixa de proximidade:
   - `75 <= cm <= 100`: `LedAzul` (`A0`)
   - `50 <= cm < 75`: `LedVerde` (`A1`)
   - `25 <= cm < 50`: `LedAmarelo` (`A2`)
   - `0 <= cm < 25`: `LedVermelho` (`A3`)
   - Fora de `0..100` cm: todos os LEDs permanecem apagados.
3. O display LCD 16×2 (`LiquidCrystal lcd(2, 3, 4, 5, 6, 7)`) exibe a distância medida seguida de `"Cm"`.
4. Para `cm < 100`, o código calcula a frequência `re = (cm - 100) * -25` para o buzzer no pino `10`, mas a chamada `tone(buz, re, 500)` encontra-se comentada no arquivo publicado no GitHub.

Não houve compilação nem teste em hardware físico nesta etapa.

## Como avançar para a reprodução

1. Definir com a comissão a licença e eventual importação dos arquivos de `BellaGratts/SensorDeRe`.
2. Conferir o esquema completo `Esquematico_SensorPET.jpg` e o projeto no [Tinkercad](https://www.tinkercad.com/things/aId6H0RIsX6) para confirmar a ligação do potenciômetro de contraste, backlight do LCD e resistores dos LEDs/buzzer.
3. Decidir sobre a correção do `tone(buz, re, 500)` comentado e da limpeza de dígitos residuais no LCD antes da compilação/teste.
4. Executar e registrar os casos em [testes](docs/testes.md).

## Limitações identificadas por leitura

- **Linha do buzzer comentada:** no `Código_SensorPET.ino` publicado (blob `d4b431e294...`), `//tone(buz,re,500);` está comentada; o buzzer só emitirá som se essa linha for ativada na revisão.
- **Divergência na cor de um LED:** o texto do tutorial cita "Verde, amarelo, laranja e vermelho", enquanto o código declara e descreve `LedAzul` (`A0`), `LedVerde` (`A1`), `LedAmarelo` (`A2`) e `LedVermelho` (`A3`).
- **Disparo de 10 ms e ausência de timeout no `pulseIn`:** o pulso do pino `gatilho` usa `delay(10)` (10 ms em vez de 10 µs especificados para o HC-SR04) e `pulseIn(echo, HIGH)` sem timeout explícito (padrão de 1 s caso não haja eco).
- **Sobrescrita no LCD sem limpeza:** `lcd.setCursor(5, 0)` imprime `cm` e `"Cm"` sem `lcd.clear()` nem preenchimento de espaços à direita, podendo manter caracteres antigos quando a distância cai de 3 para 2 ou 1 dígito.
- **Placa Arduino ausente na lista resumida:** o tutorial cita os periféricos na lista inicial de componentes sem listar explicitamente o Arduino Uno como item próprio, embora o código e o esquemático utilizem Arduino Uno.

## Pendências prioritárias

- [ ] Confirmar licença do repositório externo e decidir incorporação de `Código_SensorPET.ino` e `Esquematico_SensorPET.jpg`.
- [ ] Inspecionar `Esquematico_SensorPET.jpg` e o modelo no Tinkercad para fechar a tabela completa de resistores e ligações do LCD.
- [ ] Revisar o sketch (ativação do `tone`, pulso de 10 µs e formatação no LCD).
- [ ] Executar e registrar validação física em bancada.

[Voltar ao catálogo](../../README.md)
