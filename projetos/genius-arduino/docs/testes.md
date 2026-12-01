# Plano e registro de testes — Jogo Genius com Arduino

Estado inicial: **não executado**. O código-fonte ainda não foi recuperado.

## Ambiente a registrar

- Data, responsável e revisor: pendentes.
- Origem do código recuperado (backup GitLab ou transcrição revisada): pendente.
- Placa, montagem (protoboard/PCB) e versão da Arduino IDE/CLI: pendentes.

| ID | Procedimento | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Recuperar/transcrever o sketch e compilar para Arduino Uno | Compilação concluída sem erros | Não executado | Pendente | — |
| T02 | Energizar circuito e observar inicialização | 4 LEDs piscam 3x em sequência e entram em pisca síncrono (*standby*) | Não executado | Pendente | — |
| T03 | Selecionar dificuldade fácil (pino `12`) | Inicia sequência com até 9 cores, janela de 15 s e LEDs acesos por 250 ms | Não executado | Pendente | — |
| T04 | Selecionar dificuldade difícil (pino `7`) | Inicia sequência com até 15 cores, janela de 12 s e LEDs acesos por 125 ms | Não executado | Pendente | — |
| T05 | Repetir sequência corretamente até vencer | Progressão de 1 cor por rodada, áudio de vitória no buzzer e retorno ao *standby* | Não executado | Pendente | — |
| T06 | Errar uma cor ou estourar o tempo limite | Som/indicação de derrota no buzzer/serial, reset das variáveis e retorno ao *standby* | Não executado | Pendente | — |

Atualizar o README e o catálogo apenas após recuperar o firmware e registrar evidências nesta tabela.
