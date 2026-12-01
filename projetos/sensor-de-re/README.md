# Sensor de ré

Monte um simulador de sensor de estacionamento automotivo desenvolvido pelo **EletroPET** com **Arduino Uno**, sensor ultrassônico **HC-SR04**, **display LCD 16×2**, **4 LEDs indicadores** por faixa de distância e um **buzzer piezoelétrico** que varia o tom conforme o obstáculo se aproxima.

| Informação | Detalhe |
| --- | --- |
| Plataforma | Arduino Uno |
| Nível sugerido | Iniciante (HC-SR04, LCD 16×2 e LEDs) |
| Simulação interativa | [Projeto no Tinkercad](https://www.tinkercad.com/things/aId6H0RIsX6) |
| Firmware neste repositório | [firmware/SensorPET/SensorPET.ino](firmware/SensorPET/SensorPET.ino) |
| Esquemático neste repositório | [hardware/esquemas/Esquematico_SensorPET.jpg](hardware/esquemas/Esquematico_SensorPET.jpg) |
| Tutorial no Instructables | [Instructables — Sensor De Ré](https://www.instructables.com/Sensor-De-R%C3%A9/) |
| Estado neste acervo | Em elaboração; revisão pendente · Validação técnica: Não verificado |

## Prévia do circuito

![Esquemático do Sensor de Ré](hardware/esquemas/Esquematico_SensorPET.jpg)

## O que você vai precisar

- **1× Arduino Uno** + cabo USB / fonte 5 V
- **1× Sensor ultrassônico HC-SR04**
- **1× Display LCD 16×2** (controlador paralelo HD44780) + **1× Potenciômetro** (1 kΩ ou 10 kΩ para contraste)
- **4× LEDs** (Azul, Verde, Amarelo e Vermelho — ver nota abaixo) + **1× Buzzer piezoelétrico**
- **5× Resistores de 330 Ω** + **1× Resistor de 220 Ω**
- Protoboard e jumpers

Veja a lista completa com observações em [materiais.csv](materiais.csv).

## Passo a passo para replicar

1. **Separe os componentes:** confira todos os itens e resistores em [materiais.csv](materiais.csv).
2. **Monte o circuito na protoboard:** conecte o LCD 16×2 (`D2`–`D7`), HC-SR04 (`D8`/`D9`), buzzer (`D10`) e os 4 LEDs (`A0`–`A3`) seguindo o esquemático e a tabela completa de pinos em [docs/montagem.md](docs/montagem.md).
3. **Ajuste e grave `SensorPET.ino`:** abra [firmware/SensorPET/SensorPET.ino](firmware/SensorPET/SensorPET.ino), confira a dica importante sobre o buzzer (`tone`) e grave no Arduino Uno seguindo [docs/software.md](docs/software.md).
4. **Teste as faixas de distância na bancada:** aproxime um objeto de 100 cm até 10 cm e valide cada LED, o LCD e o buzzer em [docs/testes.md](docs/testes.md).

## Como funciona na prática

O sensor ultrassônico mede a distância em centímetros e atualiza o display LCD 16×2 e os quatro LEDs conforme a aproximação do obstáculo:

- `75 cm` a `100 cm` → acende apenas o **LED Azul** (`A0`)
- `50 cm` a `74 cm` → acende apenas o **LED Verde** (`A1`)
- `25 cm` a `49 cm` → acende apenas o **LED Amarelo** (`A2`)
- `0 cm` a `24 cm` → acende apenas o **LED Vermelho** (`A3`)
- Acima de `100 cm` → todos os LEDs ficam apagados

## Dicas e pontos de atenção antes de montar

> [!TIP]
> **Buzzer mudo no arquivo original:** na linha 45 de [firmware/SensorPET/SensorPET.ino](firmware/SensorPET/SensorPET.ino), a chamada `//tone(buz,re,500);` está **comentada** (`//`). Se você quiser que o buzzer apite ao se aproximar de 100 cm, basta remover as barras `//` dessa linha antes de compilar!

- **Cor do primeiro LED:** o texto do Instructables menciona "verde, amarelo, laranja e vermelho", mas o código real declara `LedAzul` (`A0`), `LedVerde` (`A1`), `LedAmarelo` (`A2`) e `LedVermelho` (`A3`).
- **Simule antes de montar:** você pode testar e copiar a montagem virtual diretamente no [Tinkercad](https://www.tinkercad.com/things/aId6H0RIsX6).

## Referências e transparência

- [Inventário de arquivos e esquemático](docs/inventario.md)
- [Créditos, fontes e situação de licenças](CREDITOS.md)

> [!NOTE]
> Validação técnica atual: **Não verificado** neste repositório até o registro dos ensaios na bancada em [docs/testes.md](docs/testes.md).

[Voltar ao catálogo](../../README.md)
