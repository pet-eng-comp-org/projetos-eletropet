# Software — Jogo Genius com Arduino

## Situação do código-fonte

O tutorial referencia o repositório [`https://gitlab.com/petengcomp/eletropet/jogo_genius`](https://gitlab.com/petengcomp/eletropet/jogo_genius), porém esse endereço retornou **HTTP 404** na verificação realizada em `01/12/2026`.

No tutorial existem apenas **8 imagens parciais do código** (`codigopt1.png` a `codigopt8.png`), além da descrição textual das funcionalidades. O código-fonte textual (`.ino`) ainda precisa ser recuperado pela comissão nos backups internos do PET EngComp ou transcrito e validado em revisão técnica.

## Características identificadas pela descrição do tutorial

- **Constantes de configuração (`#define`):** no início do código, parametrizam dificuldade (tempo de reação, duração em que os LEDs permanecem acesos e tamanho máximo da sequência).
- **Inicialização (`setup()`):** configura pinos de LEDs, botões e buzzer, inicializa comunicação serial para feedback no console e define a semente do gerador pseudoaleatório (`randomSeed(...)`).
- **Sequência de início e standby:** pisca os 4 LEDs 3 vezes em sequência ao ligar e depois pisca todos juntos aguardando pressionamento do botão de dificuldade fácil (pino `12`) ou difícil (pino `7`).
- **Loop de partida e áudio:** gera a sequência aleatória, lê as jogadas com contagem de tempo limite, imprime o andamento no monitor serial e executa melodias/tons no buzzer para acerto, vitória ou derrota.

## Roteiro de recuperação — ainda não executado

1. Verificar junto aos antigos membros/coordenação do PET EngComp se há cópia local ou novo endereço do repositório `jogo_genius` no GitLab/GitHub.
2. Caso não exista cópia textual, recuperar as imagens `codigopt1.png` a `codigopt8.png`, transcrever para `firmware/jogo_genius/jogo_genius.ino` e alinhar os pinos com `Genius-PCB-SCHEMATIC-BREADBOARD.fzz`.
3. Registrar versão da Arduino IDE/CLI, compilar para Arduino Uno (`arduino:avr:uno`) e executar o plano em [testes](testes.md).
