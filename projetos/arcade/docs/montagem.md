# Montagem — Arcade de jogos antigos

Estado: **em elaboração; aguardando inspeção de `Arcade Schematic.png` e levantamento dimensional do gabinete**.

## Referências

- Tutorial original: [Arcade De Jogos Antigos](https://www.instructables.com/Arcade-De-Jogos-Antigos/).
- Imagem esquemática referenciada no Passo 1: `Arcade Schematic.png` (ainda não incorporada).

## Arquitetura de conexões (a confirmar no esquema)

| Origem | Destino | Tipo de ligação | Observação |
| --- | --- | --- | --- |
| Microswitches do joystick (Cima, Baixo, Esquerda, Direita) | Entradas direcionais da placa controladora USB | Chicote 2 fios (sinal + GND comum) ou conector 5 pinos | Cada direção conectada individualmente ao encoder USB |
| Microswitches dos botões arcade | Entradas digitais da placa controladora USB | Chicote 2 fios (contato NA + GND) | Mapear logicamente no primeiro boot do RetroPie |
| Placa controladora USB | Porta USB do Raspberry Pi | Cabo USB | Se Raspberry Pi Zero, requer adaptador USB OTG / hub alimentado |
| Saída de vídeo do Raspberry Pi | Monitor | Cabo HDMI (ou mini-HDMI para HDMI no Pi Zero) | Conferir necessidade de adaptador |
| Fonte de alimentação 5 V | Entrada de energia do Raspberry Pi | Cabo micro-USB | Não alimentar o Raspberry Pi pela USB do monitor se a corrente for insuficiente |

## Cuidados de segurança elétrica e mecânica

1. **Alimentação separada do monitor vs. Raspberry Pi:** utilizar fonte dedicada de 5 V com corrente adequada para evitar quedas de tensão (*undervoltage*) quando o controlador USB e os LEDs (se houver botões iluminados) estiverem conectados.
2. **Ligação direta em GPIO vs. encoder USB:** caso uma versão futura substitua o controlador USB por ligação direta nos pinos GPIO do Raspberry Pi, lembrar que os GPIOs do Raspberry Pi operam em **3,3 V** (nunca aplicar 5 V de LEDs/alimentação nos pinos de entrada).
3. **Ventilação e fixação:** prever aberturas de ventilação no gabinete de madeira e fixação firme das fontes e cabos de rede elétrica AC (se o monitor usar alimentação interna).
4. **Ferramentas de marcenaria:** o corte e a furação da caixa de madeira exigem EPIs e supervisão adequada.

## Roteiro para concluir a montagem documentada

1. Inspecionar `Arcade Schematic.png` e exportar/registrar o diagrama final em `hardware/esquemas/`.
2. Registrar medidas, diâmetro dos furos dos botões (tipicamente 28 mm ou 30 mm) e lista completa de madeira/ferragens.
3. Montar em bancada (Raspberry Pi + encoder + botões) antes de instalar no gabinete e executar os testes em [testes](testes.md).
