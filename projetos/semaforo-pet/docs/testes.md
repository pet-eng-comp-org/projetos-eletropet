# Roteiro e registro de testes — SemáforoPet

Depois de montar os LEDs e o botão na protoboard e gravar `Semaforo.ino`, execute os testes abaixo.

> [!NOTE]
> Estado atual no acervo: **não executado / pendente**. Preencha após testar na bancada.

## Ambiente do teste (preencha ao executar)

- Data, responsável e revisor: pendentes.
- Placa, valores exatos dos resistores usados e versão da Arduino IDE/CLI: pendentes.

| ID | O que testar | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Compilar e enviar `Semaforo.ino` para Arduino Uno | Upload concluído sem erros | Não executado | Pendente | — |
| T02 | Ligar o Arduino sem tocar no botão (`D4`) | Todos os 3 LEDs permanecem apagados (pull-down funcionando) | Não executado | Pendente | — |
| T03 | Pressionar e soltar o botão em `D4` | Inicia ciclo contínuo: Verde (4 s) → Amarelo (1 s) → Vermelho (3 s) | Não executado | Pendente | — |
| T04 | Pressionar o botão `RESET` do Arduino | Ciclo para e os LEDs permanecem apagados até novo clique em `D4` | Não executado | Pendente | — |

Atualize o `README.md` e o catálogo principal apenas após registrar as evidências nesta tabela.
