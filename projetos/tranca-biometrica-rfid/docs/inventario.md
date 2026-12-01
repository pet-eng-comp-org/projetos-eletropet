# Inventário e pendências — Tranca elétrica com biometria e RFID

| Material identificado | Onde localizar | Estado local |
| --- | --- | --- |
| Sketches (`Cadastro_Biometria/`, `Cadastro_RFID/`, `Leitura_Cartao_e_Biometria/`) | [firmware/](../firmware/Leitura_Cartao_e_Biometria/Leitura_Cartao_e_Biometria.ino) | Consolidados localmente (`nomeDoUsuario.ino` higienizado com rótulos genéricos) |
| `Esquematico_PET_Tranca.fzz` e `Esquematico_PET_Tranca_bb.png` | [hardware/esquemas/](../hardware/esquemas/Esquematico_PET_Tranca_bb.png) | Consolidados localmente |
| Bibliotecas ZIP de terceiros (`Adafruit-Fingerprint-Sensor-Library`, `MFRC522`) | Gerenciador de Bibliotecas da Arduino IDE | Não incorporadas (instalação orientada em `software.md`) |
| `PET_Tranca_EngComp.tar.gz` | [Tutorial PT](https://www.instructables.com/Tranca-El%C3%A9trica-Com-Biometria-E-Leitor-RFID/) e [Tutorial EN](https://www.instructables.com/Electric-Door-Lock-With-Fingerprint-Scanner-and-RF/) | Referenciado; download direto sem sessão retorna HTTP 403 (sketches equivalentes já consolidados localmente) |
| Modelos 3D da caixa (impressa no FindesLab) e arquivos EAGLE da PCB | Ausentes nos repositórios consultados | Pendentes de localização junto à equipe |
| Vídeo de demonstração | [YouTube](https://youtu.be/R6g6OCcaGnA) | Referenciado |

## Próximos passos

1. Localizar arquivos da PCB (EAGLE) e da caixa 3D junto à equipe do EletroPET, se disponíveis.
2. Conferir no `.fzz` a proteção 3,3 V do MFRC522, compilar os três sketches e registrar [testes](testes.md).
