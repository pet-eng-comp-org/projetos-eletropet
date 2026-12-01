# Montagem — Matador de mosquitos

Este guia explica passo a passo como preparar a carcaça plástica, montar o anel de LEDs ultravioleta e ligar o **cooler 12 V** e a **chave gangorra** com segurança.

## Ferramentas e alimentação

- Fonte **12 V CC** estabilizada (>= 1 A).
- Ferro de solda, estanho, termo-retrátil (ou fita isolante), alicate/estilete/tesoura e multímetro.
- Fita isolante ou *silver tape* e arame fino ou abraçadeiras plásticas para fixação do cooler.

## Diagrama de ligações

```mermaid
flowchart LR
  PSU["Fonte 12 V CC (+ e -)"] -->|"+"| SW["Chave gangorra"]
  SW -->|"+12 V chaveado"| FAN["Cooler 12 V (+ e -)"] --> GND["Retorno negativo (0 V)"]
  SW -->|"+12 V chaveado"| RES["6x Resistores de 470 Ω (1 por LED)"] --> LEDS["6x LEDs UV (+ para -)"] --> GND
```

## Esquema de ligações elétricas

| Origem | Destino | Polaridade / Sinal | Observação |
| --- | --- | --- | --- |
| Fonte 12 V (`+`) | Terminal 1 da chave gangorra | `+12 V` | Entrada positiva |
| Terminal 2 da chave gangorra | Fio vermelho (`+`) do cooler + lado de entrada dos 6 resistores de 470 Ω | `+12 V` chaveado | Liga cooler e LEDs juntos |
| Outro lado de cada resistor de 470 Ω | Perna maior (anodo `+`) de cada um dos 6 LEDs UV | `~3,2 V` no LED | **1 resistor de 470 Ω por LED** |
| Fio preto (`-`) do cooler + pernas menores (catodo `-`) dos 6 LEDs | Fonte 12 V (`-` / `GND`) | `0 V` | Confira a polaridade antes de ligar |

## Passo a passo da montagem

1. **Prepare o corpo principal:** vire o pote cilíndrico fosco de cabeça para baixo e corte-o a cerca de **1/3 acima da base** (separando uma tampa superior mais curta e o corpo inferior com a tampa original).
2. **Instale o cooler para sugar para baixo:** encaixe o cooler dentro da parte inferior do pote, verificando a seta lateral de fluxo de ar apontando **para baixo** (em direção à tampa). Fixe com arame ou abraçadeiras e vede os vãos entre os cantos do cooler quadrado e a parede redonda com fita isolante ou *silver tape*.
3. **Monte o anel de LEDs UV:** faça 6 furos espaçados uniformemente no fundo/lateral do pote menor (ex.: pote de iogurte) ou em um disco plástico e encaixe os 6 LEDs UV.
4. **Solde os resistores e os fios:** solde **um resistor de 470 Ω na perna positiva (`+`) de cada LED**; depois junte os outros terminais dos 6 resistores no fio `+12 V` (vindo da chave) e junte todos os catodos (`-`) no fio negativo (`GND`). Isole todas as soldas com termo-retrátil ou fita isolante.
5. **Una as duas partes deixando fresta de entrada:** fixe o conjunto superior (com os LEDs UV) acima da parte inferior (com o cooler) usando hastes/espaçadores, mantendo uma abertura lateral suficiente para os mosquitos entrarem e serem sugados pelo fluxo de ar.
6. **Faça a câmara de retenção na tampa inferior:** recorte o centro da tampa original do pote grande, cole ou prenda a **tela mosqueteira** na abertura e rosqueie/encaixe a tampa no fundo do pote para que o ar saia pelos furos da tela retendo os insetos dentro.
7. **Ligue a chave e a fonte:** confirme a polaridade da fonte 12 V com multímetro, ligue à chave gangorra e finalize o isolamento dos fios.

## Cuidados de segurança elétrica e mecânica

> [!WARNING]
> - **Um resistor por LED:** em `12 V`, cada LED UV (~3,3 V) ligado em série com `470 Ω` consome `~18,5 mA` e faz o resistor dissipar `~0,16 W` (use resistores de 1/4 W ou 1/2 W). Nunca compartilhe um único resistor para vários LEDs em paralelo.
> - **Não inverta o cooler:** ligar `+12 V` invertido em um cooler CC costuma queimar a eletrônica interna dele na hora.
> - **Proteção física e ocular:** isole bem todas as emendas, evite tocar nas pás do cooler girando e não olhe diretamente para os LEDs UV acesos de perto.
