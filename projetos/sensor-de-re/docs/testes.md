# Plano e registro de testes — Sensor de ré

Estado inicial: **não executado**. A simulação no Tinkercad ou demonstração original não substituem testes atuais.

## Ambiente a registrar

- Data, responsável e revisor: pendentes.
- Revisão do firmware e decisão sobre `tone(buz, re, 500)`: pendentes.
- Placa, montagem e versão da Arduino IDE/CLI e `LiquidCrystal`: pendentes.

| ID | Procedimento | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Compilar `Código_SensorPET.ino` para Arduino Uno | Compilação concluída sem erros | Não executado | Pendente | — |
| T02 | Energizar circuito e ajustar contraste no potenciômetro do LCD | Display 16×2 exibe leitura legível com `"Cm"` | Não executado | Pendente | — |
| T03 | Posicionar obstáculo plano em `85 cm`, `60 cm`, `35 cm` e `15 cm` | Acendem respectivamente Azul (`A0`), Verde (`A1`), Amarelo (`A2`) e Vermelho (`A3`) | Não executado | Pendente | — |
| T04 | Posicionar obstáculo acima de `100 cm` | Todos os 4 LEDs apagam e `noTone(buz)` mantém buzzer em silêncio | Não executado | Pendente | — |
| T05 | Reduzir distância de `105 cm` para `9 cm` observando o LCD | Verificar presença de caracteres residuais na tela por ausência de limpeza | Não executado | Pendente | — |
| T06 | Validar comportamento sonoro do buzzer (com revisão da linha `tone`) | Frequência aumenta progressivamente conforme o objeto se aproxima abaixo de 100 cm | Não executado | Pendente | — |

Atualizar o README e o catálogo apenas após registrar evidências nesta tabela.
