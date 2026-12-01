# Montagem — Matador de mosquitos

Estado: **em elaboração; aguardando esquema elétrico explícito e revisão mecânica**.

## Referência

- Tutorial original: [Matador De Mosquitos](https://www.instructables.com/Matador-De-Mosquitos/).

## Conexões elétricas descritas no tutorial (a confirmar em esquema)

| Origem | Destino | Sinal / Polaridade | Observação |
| --- | --- | --- | --- |
| Fonte 12 V (`+`) | Terminal 1 da chave gangorra | `+12 V` | Alimentação positiva geral |
| Terminal 2 da chave gangorra | Fio positivo da ventoinha (`+`) e anodos dos 6 LEDs (via resistores) | `+12 V` chaveado | Liga/desliga simultâneo de ventoinha e LEDs |
| Anodo de cada LED UV | Terminal de resistor de 470 Ω individual | Limitação de corrente | Usar 1 resistor de 470 Ω por LED (ver nota abaixo) |
| Catodos dos 6 LEDs UV e fio negativo da ventoinha (`-`) | Fonte 12 V (`-` / GND) | `0 V` / retorno | Conferir polaridade antes de energizar |

## Cuidados de segurança elétrica e mecânica

1. **Resistores individuais por LED:** em uma fonte de **12 V**, cada ramo de LED UV (queda típica de ~3,2 V a 3,4 V) com um resistor de `470 Ω` resulta em aproximadamente `18 mA` (`(12 - 3,3) / 470 ≈ 18,5 mA`, dissipando `~0,16 W` no resistor). Utilizar **um resistor dedicado por LED** (de pelo menos `1/4 W`, preferencialmente `1/2 W` por folga térmica) e evitar ligar múltiplos LEDs em paralelo atrás de um único resistor.
2. **Polaridade da ventoinha e dos LEDs:** inverter a polaridade de um cooler CC pode danificar seu circuito de comutação interna; confirmar cores dos fios da fonte e da ventoinha com multímetro antes de ligar.
3. **Isolamento e proteção mecânica:** isolar todas as soldas e emendas (termo-retrátil ou fita isolante bem aplicada) e adicionar grade de proteção se a ventoinha ficar acessível ao toque.
4. **Exposição UV:** evitar olhar diretamente para os LEDs UV acesos a curta distância durante os testes.

## Resumo do procedimento mecânico

1. Cortar o recipiente fosco a cerca de 1/3 da base (invertido) e fixar a ventoinha na parte inferior com o fluxo de ar direcionado **para baixo** (sucção).
2. Vedar os vãos entre a moldura quadrada da ventoinha e o pote cilíndrico com fita isolante ou *silver tape* para não perder sucção.
3. Furar o suporte superior (pote menor ou disco) com 6 pontos espaçados uniformemente para os LEDs UV + resistores.
4. Unir as partes mantendo espaçamento lateral livre para entrada dos insetos e dispersão da luz UV.
5. Recortar o centro da tampa inferior e colar/fixar a tela mosqueteira para reter os insetos enquanto permite a exaustão do ar.
