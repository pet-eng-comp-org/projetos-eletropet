# Roteiro e registro de testes — Sensor de ré

Depois de montar na protoboard e gravar o Arduino Uno, use os testes abaixo para conferir display, LEDs e buzzer.

> [!NOTE]
> Estado atual no acervo: **não executado / pendente**. Preencha os resultados obtidos na sua bancada.

## Ambiente do teste (preencha ao executar)

- Data, responsável e revisor: pendentes.
- Revisão do firmware (com ou sem `tone` reativado) e montagem: pendentes.
- Versão da Arduino IDE/CLI e biblioteca `LiquidCrystal`: pendentes.

| ID | O que testar | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Compilar e gravar `Código_SensorPET.ino` no Arduino Uno | Upload concluído sem erros | Não executado | Pendente | — |
| T02 | Ajustar potenciômetro de contraste do LCD 16×2 | Distância em `Cm` exibida com nitidez na primeira linha | Não executado | Pendente | — |
| T03 | Posicionar anteparo plano a `85 cm`, `60 cm`, `35 cm` e `15 cm` do HC-SR04 | Acendem respectivamente Azul (`A0`), Verde (`A1`), Amarelo (`A2`) e Vermelho (`A3`) | Não executado | Pendente | — |
| T04 | Apontar o sensor para área livre (`> 100 cm`) | Todos os LEDs apagam e o buzzer silencia (`noTone`) | Não executado | Pendente | — |
| T05 | Aproximar o anteparo de `105 cm` até `9 cm` | Conferir no LCD se sobram caracteres antigos à direita de `"Cm"` | Não executado | Pendente | — |
| T06 | Testar som com `tone(buz, re, 500)` ativado | Frequência do buzzer fica mais aguda à medida que o objeto se aproxima | Não executado | Pendente | — |

Atualize o `README.md` e o catálogo principal apenas após registrar as evidências nesta tabela.
