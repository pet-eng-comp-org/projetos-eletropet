# Roteiro e registro de testes — Tranca elétrica com biometria e RFID

Teste toda a eletrônica e os 3 sketches na bancada **antes** de ligar o fecho elétrico HDL ou instalar a caixa na porta.

> [!NOTE]
> Estado atual no acervo: **não executado / pendente**. Preencha com os resultados obtidos na sua bancada.

## Ambiente do teste (preencha ao executar)

- Data, responsável e revisor: pendentes.
- Revisão dos 3 sketches, esquemático e montagem: pendentes.
- Versão da Arduino IDE/CLI, bootloader do Nano e bibliotecas (`Adafruit_Fingerprint`, `MFRC522`, `SSD1306Ascii`): pendentes.

| ID | O que testar | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Compilar `Cadastro_Biometria`, `Cadastro_RFID` e `Leitura_Cartao_e_Biometria` para Arduino Nano | Compilação concluída sem exceder Flash/SRAM | Não executado | Pendente | — |
| T02 | Conferir alimentação `3,3 V` no MFRC522 e estado de `D7` no boot (**sem** o fecho HDL ligado) | `3,3 V` estável no MFRC522 e relé não dispara inadvertidamente ao ligar/resetar | Não executado | Pendente | — |
| T03 | Cadastrar e listar uma digital de teste via `Cadastro_Biometria.ino` | FPM10A encontrado e `ID` salvo/listado no serial (`9600` baud) | Não executado | Pendente | — |
| T04 | Ler UID de uma tag RFID de teste via `Cadastro_RFID.ino` | UID hexadecimal impresso no Monitor Serial (`9600` baud) | Não executado | Pendente | — |
| T05 | Gravar `Leitura_Cartao_e_Biometria.ino` e testar digital/tag válida e inválida | Válido mostra saudação/autorização no OLED, acende LED verde (`D6`) e pulsa relé (`D7`) por `250` ms; inválido mostra `"NEGADO!"` e LED vermelho (`D5`) | Não executado | Pendente | — |
| T06 | Conectar o fecho elétrico HDL FEC-91 CA com fonte dedicada em bancada | Destravamento mecânico firme e abertura manual por chave preservada em falta de energia | Não executado | Pendente | — |

Atualize o `README.md` e o catálogo principal apenas após registrar as evidências nesta tabela.
