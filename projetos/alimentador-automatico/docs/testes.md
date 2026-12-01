# Roteiro e registro de testes — Alimentador automático com ATtiny85

Após recuperar `attiny85watch.ino` e montar o circuito em protoboard, execute as verificações abaixo.

> [!NOTE]
> Estado atual no acervo: **não executado / pendente** (aguardando recuperação de `attiny85watch.ino` e das 3 bibliotecas).

## Ambiente do teste (preencha ao executar)

- Data, responsável e revisor: pendentes.
- Origem do código recuperado e bibliotecas usadas: pendentes.
- Core ATtiny, clock configurado, programador ISP e versão da Arduino IDE/CLI: pendentes.

| ID | O que testar | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Compilar `attiny85watch.ino` para ATtiny85 | Compilação cabe dentro dos 8 KB de Flash / 512 B de SRAM | Não executado | Pendente | — |
| T02 | Gravar bootloader/fuses e firmware via ISP | Gravação concluída e verificada sem erros | Não executado | Pendente | — |
| T03 | Ligar circuito com display OLED 0,96" | Horário aparece nítido no OLED sem travar | Não executado | Pendente | — |
| T04 | Ajustar hora e horário do disparo pelos 2 botões | Botões respondem de forma estável | Não executado | Pendente | — |
| T05 | Aguardar o horário programado | Relé aciona o motor *vibracall* pelo tempo previsto sem reiniciar o chip | Não executado | Pendente | — |
| T06 | Medir tensão da bateria CR2032 em repouso e durante o acionamento | Verificar se a tensão não cai abaixo do mínimo de operação do ATtiny85 | Não executado | Pendente | — |

Atualize o `README.md` e o catálogo principal apenas após registrar as evidências nesta tabela.
