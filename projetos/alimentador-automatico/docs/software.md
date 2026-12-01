# Software — Alimentador automático com ATtiny85

## Situação do código-fonte

O repositório referenciado nos tutoriais ([`https://github.com/andreocunha/AtTiny85_Relogio`](https://github.com/andreocunha/AtTiny85_Relogio)) retornou **HTTP 404** na verificação em `01/12/2026`.

Pelas instruções publicadas nos tutoriais PT e EN:
- O arquivo principal do sketch chama-se **`attiny85watch.ino`** (informação presente no Passo 3 da versão em inglês).
- O repositório original incluía **3 pastas de bibliotecas** que deveriam ser copiadas para `Arduino/libraries/` (provavelmente bibliotecas adaptadas para OLED/USI I2C e controle de tempo no ATtiny85; a confirmação depende da recuperação dos arquivos).
- A programação do ATtiny85 pela Arduino IDE segue o procedimento padrão com programador ISP (os tutoriais referenciam o guia *ATtiny85 Primeiros Passos* do portal Vida de Silício).
- O tutorial EN informa que os dois botões ajustam o relógio e o código aciona o relé quando o horário atinge `12:00 am` (configurável no código).

## Roteiro de recuperação — ainda não executado

1. Verificar com antigos integrantes do PET EngComp ou na pasta do [Google Drive](https://drive.google.com/drive/folders/1HeXaicl6ardwZr5LtuaeoTvPOFSTYtZ-?usp=sharing) se há cópia de `attiny85watch.ino` e das 3 bibliotecas originais.
2. Registrar exatamente o core ATtiny utilizado na Arduino IDE (ex.: `ATTinyCore` ou `damellis/attiny`), clock/fusíveis (ex.: 1 MHz ou 8 MHz interno) e programação via Arduino como ISP.
3. Compilar e executar os casos descritos em [testes](testes.md).
