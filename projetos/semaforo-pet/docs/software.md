# Software e configuração — SemáforoPet

Este projeto usa apenas funções padrão do Arduino — **não precisa instalar nenhuma biblioteca externa** e o código já está consolidado neste repositório.

## 1. Como abrir e gravar o código

1. Clone o repositório oficial do EletroPET:
   ```bash
   git clone https://github.com/pet-eng-comp-org/projetos-eletropet.git
   ```
2. Abra [firmware/Semaforo/Semaforo.ino](../firmware/Semaforo/Semaforo.ino) na **Arduino IDE**.
3. Em **Ferramentas → Placa**, escolha **Arduino Uno** e selecione a porta serial.
4. Clique em **Carregar (Upload)**.

## 2. Como o código funciona e como personalizar

- O `setup()` configura `11` (`verde`), `12` (`amarelo`) e `13` (`vermelho`) como `OUTPUT`, e o pino `4` como `INPUT`.
- No `loop()`, quando você pressiona o botão no pino `4` (`HIGH`), a sequência roda e grava `modo = 1`, mantendo o ciclo infinito:
  - `delay(4000);` → `4` segundos no verde
  - `delay(1000);` → `1` segundo no amarelo
  - `delay(3000);` → `3` segundos no vermelho
- Para mudar os tempos de cada cor, basta alterar os valores em milissegundos dentro das chamadas `delay(...)` e regravar a placa.

## 3. Como testar no navegador antes de comprar peças (Wokwi)

Se você ainda não tem um Arduino Uno físico em mãos, pode testar o projeto gratuitamente no simulador **Wokwi**:

1. Abra um novo projeto de Arduino Uno em [wokwi.com/projects/new/arduino-uno](https://wokwi.com/projects/new/arduino-uno).
2. Copie o conteúdo de [firmware/Semaforo/Semaforo.ino](../firmware/Semaforo/Semaforo.ino) para o editor de código da tela.
3. No diagrama ao lado, adicione **3 LEDs** (verde no pino `11`, amarelo no `12` e vermelho no `13`, cada um em série com um resistor para `GND`) e **1 pushbutton** ligando `5V` ao pino `4` com um resistor de `10 kΩ` para `GND`.
4. Clique em **Start Simulation** e pressione o botão para observar o ciclo `4 s → 1 s → 3 s`.
