# Montagem — Alimentador automático com ATtiny85

Este guia explica como inspecionar o esquemático original, preparar a placa com **ATtiny85**, **OLED 0,96"** e **CR2032**, e quais cuidados elétricos observar antes de ligar o **relé** e o **motor *vibracall***.

> [!NOTE]
> O esquema completo está nos arquivos **`RelogioATtiny85.fzz`**, **`relogio.sch`** (anexado no tutorial EN) e **`relogio.brd`**, disponíveis na página autenticada do Instructables ou na [pasta do Google Drive](https://drive.google.com/drive/folders/1HeXaicl6ardwZr5LtuaeoTvPOFSTYtZ-?usp=sharing). Consulte esses arquivos para confirmar a pinagem exata antes de soldar.

## Ferramentas e alimentação

- Protoboard, jumpers, ferro de solda, multímetro e **programador ISP** (ex.: um Arduino Uno configurado como *Arduino as ISP*) para gravar o ATtiny85 antes de encaixá-lo no circuito.
- Soquete DIP-8 (fortemente recomendado para poder retirar e regravar o ATtiny85 sem dessoldar).
- Alimentação: pilha botão **CR2032 (3 V)** (confirmar no `relogio.sch` se o relé/motor usa alimentação auxiliar separada).

## Diagrama de blocos

```mermaid
flowchart LR
  BAT["Pilha CR2032 (3 V)"] -->|"VCC / GND"| MCU["ATtiny85 (DIP-8)"]
  MCU <-->|"I2C (confirmar pinos no relogio.sch)"| OLED["Display OLED 0,96 pol."]
  MCU <-->|"Entradas digitais (confirmar no .sch)"| BTN["2x Push buttons"]
  MCU -->|"Sinal + Driver/Transistor + Diodo flyback"| REL["Relé + Motor vibracall (verificar fonte no .sch)"]
```

## O que conferir no esquemático antes de montar

| Bloco do circuito | O que verificar em `relogio.sch` / `RelogioATtiny85.fzz` |
| --- | --- |
| **ATtiny85** | Pinos de alimentação (`VCC` pino 8, `GND` pino 4) e pino `RESET` (`PB5`, pino 1) |
| **Display OLED 0,96"** | Pinos I2C (`SDA`/`SCL`, tipicamente `PB0`/`PB2` no ATtiny85) e alimentação 3 V |
| **2× Push buttons** | Pinos digitais de entrada e presença de resistores pull-up/pull-down |
| **Relé + motor *vibracall*** | Pino de controle no ATtiny85, transistor/driver, diodo de proteção (*flyback*) e fonte da carga |

## Passo a passo da montagem

1. **Baixe e abra `relogio.sch` / `RelogioATtiny85.fzz`** para anotar cada pino do ATtiny85 (DIP-8).
2. **Monte primeiro em protoboard usando um soquete/jumpers**, testando o ATtiny85 já gravado com o display OLED e os dois botões.
3. **Verifique a etapa do relé e motor *vibracall*** em bancada, medindo a tensão da CR2032 durante o acionamento.
4. **Passe para a placa de fenolite ou PCB (`relogio.brd`)** apenas após validar o funcionamento completo na protoboard.

## Cuidados de segurança elétrica

> [!WARNING]
> **Leia antes de montar a etapa do relé/motor:**
> - **Corrente da pilha CR2032:** uma CR2032 fornece poucos miliampères contínuos e sofre queda rápida de tensão sob pico de carga. Se o relé ou o motor *vibracall* puxarem corrente diretamente da CR2032 sem estágio adequado ou alimentação auxiliar, o ATtiny85 pode reiniciar na hora do disparo. Confira como `relogio.sch` resolve essa alimentação.
> - **Cargas indutivas exigem driver e diodo *flyback*:** nunca acione uma bobina de relé ou motor diretamente pelo pino do ATtiny85; utilize transistor/driver e diodo de roda-livre (*flyback*) em paralelo com a bobina.
