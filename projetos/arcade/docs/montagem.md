# Montagem — Arcade de jogos antigos

Este guia mostra como conectar o joystick e os botões arcade à placa controladora USB (*encoder*), ligar tudo ao **Raspberry Pi** e preparar o gabinete de madeira.

> [!NOTE]
> O tutorial original traz a imagem esquemática `Arcade Schematic.png` no [Passo 1 do Instructables](https://www.instructables.com/Arcade-De-Jogos-Antigos/) (ainda não importada neste repositório).

## Ferramentas e alimentação

- Fonte **5 V regulada** compatível com o seu modelo de Raspberry Pi (recomenda-se >= 2 A a 2,5 A para evitar alertas de subtensão ao alimentar o controlador USB).
- Cabo HDMI (ou adaptador mini-HDMI para HDMI no Raspberry Pi Zero) e adaptador USB OTG se o Raspberry Pi não tiver porta USB-A padrão.
- Ferramentas de marcenaria (serra copo do diâmetro dos botões, furadeira, parafusos) com uso de EPIs.

## Diagrama de ligações

```mermaid
flowchart LR
  JOY["Joystick (4 microswitches)"] -->|"Chicotes"| ENC["Controladora USB (Encoder)"]
  BTN["Botões arcade (microswitches)"] -->|"Chicotes"| ENC
  ENC -->|"Cabo USB"| RPI["Raspberry Pi"]
  PSU["Fonte 5 V regulada (>= 2 A)"] -->|"Energia"| RPI
  RPI -->|"Cabo HDMI"| MON["Monitor HDMI"]
```

## Ligações passo a passo

| Origem | Destino | Conexão | Observação |
| --- | --- | --- | --- |
| Microswitches do joystick (4 direções: Cima, Baixo, Esquerda, Direita) | Entradas direcionais do controlador USB | Chicote de 2 fios por chave (ou conector 5 pinos) | Ligue cada direção em uma entrada separada |
| Microswitches dos botões arcade | Entradas digitais do controlador USB | Chicote de 2 fios (contato NA + comum) | Os botões podem ser ligados em qualquer entrada livre e mapeados depois no RetroPie |
| Placa controladora USB | Porta USB do Raspberry Pi | Cabo USB | Para 2 jogadores, use um segundo encoder USB |
| Saída HDMI do Raspberry Pi | Monitor | Cabo HDMI | Ligue antes de energizar o Raspberry Pi |
| Fonte 5 V | Entrada de energia do Raspberry Pi | Cabo micro-USB | Não alimente pela porta USB do monitor |

## Passo a passo da montagem

1. **Teste primeiro na bancada (fora da madeira):** conecte o joystick e os botões ao controlador USB, ligue o controlador USB e o monitor ao Raspberry Pi e valide tudo antes de montar a caixa.
2. **Marque e fure a madeira:** meça o diâmetro exato dos botões (normalmente 28 mm ou 30 mm) e a base metálica do joystick, faça os furos no tampo superior e preveja aberturas de ventilação na caixa.
3. **Fixe os controles e passe os chicotes:** encaixe os botões, parafuse o joystick por baixo do tampo e conecte os terminais *faston* dos chicotes nos microswitches.
4. **Organize Raspberry Pi, monitor e fiação interna:** fixe as placas de forma firme, mantendo cabos de força AC (se houver) bem isolados e longe das conexões USB.

## Cuidados de segurança elétrica e mecânica

- Evite usar ligações diretas nos pinos GPIO do Raspberry Pi se já estiver usando encoder USB; se algum dia optar por GPIO direto, lembre-se de que o Raspberry Pi opera em **3,3 V** (nunca aplique 5 V de LEDs de botões nos GPIOs).
- Mantenha ventilação adequada no gabinete para evitar superaquecimento do Raspberry Pi e da fonte.
