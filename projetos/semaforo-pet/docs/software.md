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
