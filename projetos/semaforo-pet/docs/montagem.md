# Montagem — SemáforoPet

Estado: **em elaboração; pinagem principal confirmada em `Semaforo.ino`, aguardando inspeção de `Semaforo 1.0 - fitzing.fzz` e `semaforo.brd` para confirmar função do segundo botão e valores exatos dos resistores**.

## Referências

- Tutorial original: [SemáforoPet](https://www.instructables.com/Sem%C3%A1foroPet/).
- Arquivos referenciados: `Semaforo 1.0 - fitzing.fzz`, `semaforo.brd`, `kicad1.png`, `kicad2.png`, `kicad3.jpg`.

## Conexões identificadas pelo firmware (`Semaforo.ino`)

| Origem (Arduino Uno) | Destino | Função / Sinal | Evidência e observação |
| --- | --- | --- | --- |
| `D11` | LED verde (anodo via resistor) | Saída digital (`OUTPUT`) | `int verde = 11` |
| `D12` | LED amarelo (anodo via resistor) | Saída digital (`OUTPUT`) | `int amarelo = 12` |
| `D13` | LED vermelho (anodo via resistor) | Saída digital (`OUTPUT`) | `int vermelho = 13` (compartilha o LED `L` interno da placa) |
| `D4` | Botão de início + pull-down `10 kΩ` | Entrada digital (`INPUT`) | `pinMode(4, INPUT)`; aciona quando vai a `HIGH` |
| `5V` e `GND` | Botão e catodos dos LEDs | Alimentação 5 V e terra comum | Confirmar no `.fzz`/`.brd` a ligação do segundo pushbutton listado no tutorial |

## Cuidados de segurança elétrica

1. **Resistores limitadores obrigatórios:** garantir que os três LEDs utilizem resistores em série (`220 Ω` a `1 kΩ`) antes de energizar; no pino `13`, considerar que o Arduino Uno já possui LED indicador integrado.
2. **Pull-down no botão (`D4`):** sem o resistor de pull-down de `10 kΩ` para `GND`, o pino `4` ficará flutuando e o semáforo pode iniciar espontaneamente por ruído elétrico.

## Roteiro para concluir a montagem documentada

1. Baixar `Semaforo 1.0 - fitzing.fzz` e `semaforo.brd` autenticados no Instructables e exportar o esquemático para `hardware/esquemas/`.
2. Confirmar se o segundo botão listado no tutorial está ligado ao pino `RESET` ou se sobrou de uma versão anterior.
3. Montar em protoboard e registrar resultados em [testes](testes.md).
