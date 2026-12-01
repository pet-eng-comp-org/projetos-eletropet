# Software e configuração — SemáforoPet

Este projeto usa apenas funções padrão do Arduino — **não precisa instalar nenhuma biblioteca externa**.

## 1. Como obter e gravar o código

1. Baixe o arquivo [`Semaforo.ino`](https://github.com/aandrelouis/SemaforoPet/blob/main/Semaforo.ino) no repositório [`aandrelouis/SemaforoPet`](https://github.com/aandrelouis/SemaforoPet).
2. Salve dentro de uma pasta chamada `Semaforo/` (o nome da pasta deve coincidir com `Semaforo.ino`).
3. Abra `Semaforo.ino` na **Arduino IDE**.
4. Em **Ferramentas → Placa**, escolha **Arduino Uno** e selecione a porta serial.
5. Clique em **Carregar (Upload)**.

## 2. Como o código funciona e como personalizar

- O `setup()` configura `11` (`verde`), `12` (`amarelo`) e `13` (`vermelho`) como `OUTPUT`, e o pino `4` como `INPUT`.
- No `loop()`, quando você pressiona o botão no pino `4` (`HIGH`), a sequência roda e grava `modo = 1`, mantendo o ciclo infinito:
  - `delay(4000);` → `4` segundos no verde
  - `delay(1000);` → `1` segundo no amarelo
  - `delay(3000);` → `3` segundos no vermelho
- Para mudar os tempos de cada cor, basta alterar os valores em milissegundos dentro das chamadas `delay(...)` e regravar a placa.
