# Plano e registro de testes — Alimentador automático com ATtiny85

Estado inicial: **não executado**. O firmware e as bibliotecas ainda precisam ser recuperados.

## Ambiente a registrar

- Data, responsável e revisor: pendentes.
- Origem do código recuperado (`attiny85watch.ino` e 3 bibliotecas): pendente.
- Core ATtiny, clock/fusíveis, programador ISP e versão da Arduino IDE/CLI: pendentes.

| ID | Procedimento | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Recuperar código/bibliotecas e compilar para ATtiny85 | Compilação concluída dentro dos limites de flash/SRAM (8 KB / 512 B) | Não executado | Pendente | — |
| T02 | Gravar bootloader/fusíveis e firmware via ISP | Gravação e verificação sem erros | Não executado | Pendente | — |
| T03 | Energizar em bancada e testar exibição no OLED 0,96" | Horário legível no display sem travamentos | Não executado | Pendente | — |
| T04 | Ajustar hora e alarme pelos dois botões táteis | Navegação e alteração de horário responsivas (com *debounce*) | Não executado | Pendente | — |
| T05 | Aguardar transição para o horário programado | Saída de acionamento dispara relé/motor pelo tempo previsto sem resetar o ATtiny85 | Não executado | Pendente | — |
| T06 | Avaliar autonomia e queda de tensão na pilha CR2032 durante acionamento | Medir tensão da célula em repouso e sob carga | Não executado | Pendente | — |

Atualizar o README e o catálogo apenas após recuperar os arquivos e registrar evidências nesta tabela.
