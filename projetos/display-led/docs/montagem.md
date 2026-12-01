# Montagem — Display LED

Estado: **aguardando conferência do esquema original**. Não utilizar esta página isoladamente como mapa de ligação.

## Referências

O [tutorial original](https://www.instructables.com/Display-LED-Matriz-8x32-Com-NodeMCU/) referencia o esquema Fritzing `displayPET.fzz`, a placa `DisplayPET.brd` e o pacote `DisplayPET_Eagle_Kicad_3D.tar.gz`. Esses arquivos ainda não foram importados ou inspecionados nesta etapa.

## O que está confirmado e o que falta

| Elemento | Evidência disponível | Conferência necessária |
| --- | --- | --- |
| Seleção do display (CS) | Sketch declara `csPin = D8` (GPIO15 no NodeMCU ESP8266) | Comparar com a conexão CS no esquema `displayPET.fzz` e na placa `DisplayPET.brd` |
| Quantidade de módulos | Sketch declara quatro módulos (`numberOfHorizontalDisplays = 4`) | Conferir orientação e encadeamento físicos (DIN → DOUT) |
| Dados e clock (SPI) | Biblioteca `LedControlSPIESP8266.h` / `FC16.h` utiliza SPI de hardware do ESP8266 | Confirmar na biblioteca e no esquema se usa D7 (GPIO13/MOSI) para DIN e D5 (GPIO14/SCK) para CLK |
| Alimentação e terra | Não definidos nesta documentação | Conferir se o módulo MAX7219 opera alimentado em 5 V (`VIN`/`VU`) ou 3,3 V, a corrente máxima com todos os LEDs acesos e o referenciamento de terra comum |
| Chave 2 posições (3 pinos) | Listada no tutorial (PT e EN) | Conferir se atua como corte de alimentação ou seleção de estado e qual a capacidade de corrente |

## Cuidados de segurança elétrica (a conferir antes de energizar)

1. **Tensão lógica vs. alimentação do MAX7219:** os GPIOs do NodeMCU ESP8266 operam em **3,3 V** e não são garantidamente tolerantes a 5 V, enquanto muitos módulos de matriz MAX7219 especificam alimentação típica de 5 V (`VIH` mínimo de 3,5 V no datasheet do MAX7219). Conferir no esquema e em bancada se o display opera com confiabilidade a partir da lógica de 3,3 V do ESP8266 (ou se há adaptação de nível/alimentação).
2. **Orçamento de corrente:** uma matriz 8×32 (4 módulos MAX7219 = 256 LEDs) pode exigir pico elevado quando vários LEDs acendem simultaneamente; verificar a capacidade da fonte e do regulador 3,3 V do NodeMCU para não sobrecarregar o regulador interno.
3. **Pino de boot (`D8` / GPIO15):** no ESP8266, GPIO15 precisa permanecer em nível baixo na inicialização; o pino `CS` do MAX7219 ou eventuais resistores externos não devem mantê-lo em nível alto durante o boot.

## Roteiro para concluir a montagem documentada

1. Abrir o arquivo Fritzing e exportar uma imagem legível para `hardware/esquemas/`.
2. Registrar uma tabela completa de conexões, distinguindo nomes impressos na placa de números GPIO.
3. Completar alimentação, conectores e materiais de montagem no CSV.
4. Montar e conferir a continuidade com o circuito desenergizado.
5. Realizar a primeira energização e registrar resultado no documento de testes.
6. Fotografar a montagem real, registrando autoria e revisão.

As pastas de hardware e imagens devem ser criadas quando os arquivos forem incorporados. Nenhuma pinagem de dados/clock foi presumida.
