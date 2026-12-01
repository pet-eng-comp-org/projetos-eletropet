# Roteiro e registro de testes — Jogo Genius com Arduino

Após recuperar/transcrever o código e montar o circuito na protoboard, valide cada etapa abaixo.

> [!NOTE]
> Estado atual no acervo: **não executado / pendente** (aguardando recuperação do sketch `.ino`).

## Ambiente do teste (preencha ao executar)

- Data, responsável e revisor: pendentes.
- Origem do código usado (backup GitLab ou transcrição de `codigopt1..8.png`): pendente.
- Versão da Arduino IDE/CLI e placa usada: pendentes.

| ID | O que testar | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Compilar o sketch recuperado para **Arduino Uno** | Compilação concluída sem erros | Não executado | Pendente | — |
| T02 | Energizar o circuito na protoboard | Os 4 LEDs piscam em sequência 3× e entram em pisca conjunto (*standby*) | Não executado | Pendente | — |
| T03 | Pressionar o botão de dificuldade fácil (pino `12`) | Inicia partida com sequência até `9` cores, janela de `15` s e LEDs acesos por `250` ms | Não executado | Pendente | — |
| T04 | Pressionar o botão de dificuldade difícil (pino `7`) | Inicia partida com sequência até `15` cores, janela de `12` s e LEDs acesos por `125` ms | Não executado | Pendente | — |
| T05 | Acertar toda a sequência até o limite do nível | Buzzer toca melodia de vitória, serial confirma e jogo volta ao *standby* | Não executado | Pendente | — |
| T06 | Errar uma cor ou deixar o tempo acabar | Buzzer indica derrota, jogo reseta e volta ao *standby* | Não executado | Pendente | — |

Atualize o `README.md` e o catálogo principal apenas após registrar as evidências reais nesta tabela.
