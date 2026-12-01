# Plano e registro de testes — SemáforoPet

Estado inicial: **não executado**. O vídeo do tutorial original não substitui validação atual.

## Ambiente a registrar

- Data, responsável e revisor: pendentes.
- Placa, montagem (protoboard/PCB) e versão da Arduino IDE/CLI e core AVR: pendentes.

| ID | Procedimento | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Compilar `Semaforo.ino` para Arduino Uno | Compilação concluída sem erros ou avisos | Não executado | Pendente | — |
| T02 | Energizar o circuito sem pressionar o botão (`D4`) | Os 3 LEDs permanecem apagados (pull-down evita disparo falso) | Não executado | Pendente | — |
| T03 | Pressionar e soltar o botão em `D4` | Inicia ciclo: Verde (4 s) → Amarelo (1 s) → Vermelho (3 s) e repete continuamente | Não executado | Pendente | — |
| T04 | Acionar botão de reset do Arduino (ou segundo botão, se ligado ao reset) | Sistema reinicia para o estado apagado aguardando novo acionamento em `D4` | Não executado | Pendente | — |

Atualizar o README e o catálogo apenas após registrar evidências nesta tabela.
