# Software e recuperação do código — Jogo Genius com Arduino

Este guia explica a estrutura do programa do **Jogo Genius** e como recuperar o arquivo `.ino` enquanto o repositório original no GitLab estiver fora do ar.

## 1. Situação do repositório original

O tutorial aponta para `https://gitlab.com/petengcomp/eletropet/jogo_genius`, porém esse endereço retornou **HTTP 404** em `01/12/2026`.

Enquanto um backup do arquivo `.ino` não for restaurado pelo grupo, existem **8 capturas de tela completas do código** anexadas nos Passos 3 a 6 do [tutorial no Instructables](https://www.instructables.com/Jogo-Genius-Com-Arduino/):
- `codigopt1.png` e `codigopt2.png` (Passo 3 — definições, pinos e `setup()`)
- `codigopt3.png`, `codigopt4.png` e `codigopt5.png` (Passo 4 — botões de dificuldade, *standby* e geração da sequência)
- `codigopt6.png` e `codigopt7.png` (Passo 5 — laço principal da partida e feedback no Monitor Serial)
- `codigopt8.png` (Passo 6 — vitória/derrota, reset das configurações e efeitos sonoros)

## 2. Como reconstruir ou preparar o sketch

1. Baixe as imagens `codigopt1.png` a `codigopt8.png` no tutorial e transcreva o código para `jogo_genius/jogo_genius.ino`.
2. Confira se os pinos de LEDs, botões e buzzer no código batem **exatamente** com os do seu arquivo `Genius-PCB-SCHEMATIC-BREADBOARD.fzz`.
3. Se quiser ajustar a velocidade ou o número de rodadas, altere as constantes `#define` no topo do código. Valores originais descritos no tutorial:
   - **Fácil (botão pino `12`):** `9` cores máximas, `15` segundos por jogada, `250` ms com LED aceso.
   - **Difícil (botão pino `7`):** `15` cores máximas, `12` segundos por jogada, `125` ms com LED aceso.

## 3. Como compilar e gravar

1. Abra o arquivo `.ino` na **Arduino IDE**.
2. Em **Ferramentas → Placa**, selecione **Arduino Uno**.
3. Clique em **Verificar (Compilar)** e depois em **Carregar (Upload)**.
4. Abra o **Monitor Serial** para acompanhar as mensagens de andamento da partida e o resultado final.
