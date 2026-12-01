# Plano e registro de testes — Tranca elétrica com biometria e RFID

Estado inicial: **não executado**. O vídeo de demonstração original não equivale a validação atual.

## Ambiente a registrar

- Data, responsável e revisor: pendentes.
- Revisão dos 3 sketches, esquemático e montagem (protoboard/PCB): pendentes.
- Versão da Arduino IDE/CLI, core `arduino:avr` e bibliotecas (`Adafruit_Fingerprint`, `MFRC522`, `SSD1306Ascii`): pendentes.

| ID | Procedimento | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Compilar `Cadastro_Biometria`, `Cadastro_RFID` e `Leitura_Cartao_e_Biometria` para Arduino Nano | Compilação concluída dentro dos limites de Flash/SRAM | Não executado | Pendente | — |
| T02 | Conferir alimentação 3,3 V do MFRC522 e estado de `trancaRele` durante o boot (sem o fecho HDL ligado) | MFRC522 recebe ~3,3 V estável e relé não dispara inadvertidamente no reset/boot | Não executado | Pendente | — |
| T03 | Cadastrar e consultar digital de teste com `Cadastro_Biometria.ino` | Digital gravada e listada na memória do FPM10A via serial (9600 baud) | Não executado | Pendente | — |
| T04 | Ler UID de tag RFID de teste com `Cadastro_RFID.ino` | UID hexadecimal exibido corretamente na serial | Não executado | Pendente | — |
| T05 | Testar `Leitura_Cartao_e_Biometria.ino` com digital/tag autorizada e não autorizada | Autorizado acende LED verde, mostra mensagem no OLED e pulsa relé por 250 ms; não autorizado mostra `"NEGADO!"` e LED vermelho | Não executado | Pendente | — |
| T06 | Validar acionamento isolado do fecho elétrico HDL FEC-91 CA em bancada | Destravamento mecânico consistente com fonte dedicada e abertura manual preservada em falta de energia | Não executado | Pendente | — |

Atualizar o README e o catálogo apenas após registrar evidências nesta tabela.
