# Montagem — Display LED matriz 8×32

Este guia explica como preparar a ligação física entre o **NodeMCU ESP8266** e a **matriz de LEDs 8×32 (MAX7219)** em protoboard antes de partir para uma placa PCB definitiva.

> [!NOTE]
> O esquema Fritzing (`displayPET.fzz`) e o layout EAGLE (`DisplayPET.brd`) estão disponíveis na página autenticada do [tutorial original](https://www.instructables.com/Display-LED-Matriz-8x32-Com-NodeMCU/), mas ainda não foram abertos nesta etapa. Use a tabela abaixo junto com a conferência visual do arquivo `.fzz` antes de energizar.

## Ferramentas e alimentação

- Protoboard, cabos jumper macho-fêmea / macho-macho e cabo micro-USB de dados.
- Multímetro para conferência de continuidade e tensão antes de ligar.
- Alimentação: 5 V via USB (ou fonte externa 5 V regulada para a matriz, dependendo do projeto da PCB).

## Diagrama de ligações

```mermaid
flowchart LR
  MCU["NodeMCU ESP8266"]
  MAT["Matriz LED 8x32 MAX7219 (lado IN)"]
  MCU -->|"D8 (GPIO15)"| MAT_CS["CS (Load)"] --> MAT
  MCU -->|"D7 (GPIO13 - confirmar no .fzz)"| MAT_DIN["DIN (MOSI)"] --> MAT
  MCU -->|"D5 (GPIO14 - confirmar no .fzz)"| MAT_CLK["CLK (SCK)"] --> MAT
  PWR["Alimentação + Chave 2 posições (confirmar no .fzz)"] -->|"VCC e GND comum"| MAT
```

## Tabela de conexões

Pela leitura do sketch `DISPLAY_PET.ino` e das bibliotecas `FC16` / `LedControlSPIESP8266`:

| Pino na matriz MAX7219 | Pino no NodeMCU | GPIO (ESP8266) | Função e observação |
| --- | --- | --- | --- |
| `CS` (Load) | `D8` | `GPIO15` | Seleção do display (`const int csPin = D8;` no código) |
| `DIN` (Data In) | `D7` | `GPIO13` | Dados SPI (`MOSI` hardware do ESP8266 — confirmar no `.fzz`) |
| `CLK` (Clock) | `D5` | `GPIO14` | Clock SPI (`SCK` hardware do ESP8266 — confirmar no `.fzz`) |
| `VCC` | `VIN` / `VU` ou `3V3` | — | **Confirmar no `.fzz`:** verificar se a matriz recebe 5 V (`VIN`/`VU`) ou 3,3 V |
| `GND` | `GND` | — | Referência comum obrigatória entre NodeMCU, matriz e fonte |
| Chave 2 posições (3 pinos) | — | — | **Confirmar no `.fzz`:** verificar se corta a alimentação da placa/display |

## Passo a passo da montagem

1. **Posicione os componentes na protoboard:** encaixe o NodeMCU de modo que ambas as fileiras de pinos fiquem acessíveis.
2. **Confira o sentido da matriz:** o módulo 8×32 possui lado de entrada (`IN`: `VCC`, `GND`, `DIN`, `CS`, `CLK`) e lado de saída (`OUT`). Conecte os fios sempre no lado de **entrada (`IN`)**.
3. **Ligue os sinais SPI:** conecte `CS` ao pino `D8`, e confira no arquivo `displayPET.fzz` as ligações exatas de `DIN` (`D7`) e `CLK` (`D5`).
4. **Ligue a alimentação e a chave:** faça a ligação do `GND` comum e do `VCC` conforme o esquema `displayPET.fzz`, incluindo a chave seletora de 2 posições.
5. **Confira tudo antes de ligar o USB:** verifique com multímetro se não há curto-circuito entre `VCC` e `GND`.
6. **Opcional — placa PCB:** após validar tudo na protoboard, você pode fabricar a placa usando `DisplayPET.brd` e os arquivos 3D em `DisplayPET_Eagle_Kicad_3D.tar.gz` (anexados no tutorial do Instructables).

## Cuidados de segurança elétrica

> [!WARNING]
> **Tensão lógica (3,3 V vs. 5 V) e pino de boot (`D8`):**
> - Os GPIOs do NodeMCU ESP8266 operam em **3,3 V**. Embora muitos módulos MAX7219 aceitem sinais lógicos de 3,3 V quando alimentados a 5 V (ou operem com tensão reduzida), o datasheet do MAX7219 especifica `VIH` mínimo de 3,5 V; confira no `.fzz` como o circuito alimenta o módulo e valide o funcionamento estável em bancada.
> - Uma matriz 8×32 possui **256 LEDs** (4 módulos MAX7219). Em brilho máximo, o pico de corrente pode ser alto — evite alimentar cargas elevadas pelo pino `3V3` do regulador interno do NodeMCU.
> - O pino `D8` (`GPIO15`) precisa permanecer em nível baixo durante a inicialização do ESP8266; garanta que o circuito ligado a `CS` não mantenha `D8` forçado em nível alto no boot.

## Arquivos de referência

- Esquema Fritzing e PCB referenciados em [docs/inventario.md](inventario.md).
