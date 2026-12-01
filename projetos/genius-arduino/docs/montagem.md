# Montagem — Jogo Genius com Arduino

Estado: **em elaboração; aguardando inspeção de `Genius-PCB-SCHEMATIC-BREADBOARD.fzz` e `montagem-SCHEMATIC.png`**. Não utilizar esta página isoladamente como mapa completo de ligações.

## Referências

- Tutorial original: [Jogo Genius Com Arduino](https://www.instructables.com/Jogo-Genius-Com-Arduino/).
- Arquivos referenciados: `Genius-PCB-SCHEMATIC-BREADBOARD.fzz`, `montagem-BREADBOARD.png`, `montagem-SCHEMATIC.png`, `montagem-PCB.png`, `pcb-3d-front.png`, `pcb-3d-back.png`.

## O que está confirmado e o que falta

| Elemento | Evidência disponível | Conferência necessária |
| --- | --- | --- |
| Botão dificuldade fácil | Texto do tutorial (Passo 8) informa **pino 12** do Arduino | Confirmar se usa `INPUT_PULLUP` interno ou resistor externo no `.fzz` |
| Botão dificuldade difícil | Texto do tutorial (Passo 8) informa **pino 7** do Arduino | Confirmar se usa `INPUT_PULLUP` interno ou resistor externo no `.fzz` |
| 4 LEDs + 4 resistores de 330 Ω | Listados no tutorial | Confirmar pinos digitais correspondentes no `.fzz` / `montagem-SCHEMATIC.png` |
| 4 botões de cores | Listados no tutorial | Confirmar pinos e topologia de pull-up/pull-down no `.fzz` |
| Buzzer + resistor de 1 kΩ | Listados no tutorial | Confirmar pino PWM/digital e se há resistor em série com o buzzer |
| Alimentação e terra | Arduino Uno (5 V) | Conferir distribuição de `5V` e `GND` na protoboard e na PCB |

## Cuidados de segurança elétrica

1. **Polaridade e corrente dos LEDs:** verificar anodo/catodo de cada LED e garantir os resistores de `330 Ω` em série antes de energizar os pinos do Arduino Uno.
2. **Corrente no pino do buzzer:** caso o buzzer seja passivo/ativo ligado diretamente a um pino digital do ATmega328P, manter a corrente por pino dentro dos limites seguros (`<= 20 mA` recomendado, `40 mA` máximo absoluto); o resistor de `1 kΩ` listado nos componentes deve ter sua posição confirmada no esquema.
3. **Conferência pré-energização:** verificar ausência de curtos entre `5V` e `GND` antes de conectar o Arduino à porta USB.

## Roteiro para concluir a montagem documentada

1. Baixar `Genius-PCB-SCHEMATIC-BREADBOARD.fzz` autenticado no Instructables e abrir no Fritzing.
2. Exportar o esquemático em PNG/PDF/SVG para `hardware/esquemas/` e preencher a tabela completa de pinos.
3. Montar em protoboard e validar antes de produzir a PCB.
