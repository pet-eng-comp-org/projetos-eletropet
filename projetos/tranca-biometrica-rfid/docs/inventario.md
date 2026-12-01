# Inventário e pendências — Tranca elétrica com biometria e RFID

| Material identificado | Onde localizar | Estado local |
| --- | --- | --- |
| Sketches (`Cadastro_Biometria/`, `Cadastro_RFID/`, `Leitura_Cartao_e_Biometria/`) | [`andreocunha/PET_Tranca_EngComp`](https://github.com/andreocunha/PET_Tranca_EngComp) (commit `ae654726c88f`) | Lidos; não importados (`nomeDoUsuario.ino` contém nomes pessoais e repo não tem `LICENSE`) |
| `Adafruit-Fingerprint-Sensor-Library-master.zip` e `MFRC522.zip` | Mesmo repositório (blobs `879c230e92...` e `7410348bb7...`) | Não auditados; não importados (bibliotecas de terceiros) |
| `Esquematico_PET_Tranca.fzz`, `Esquematico_PET_Tranca_bb.png`, `exemplo.jpg` | [`andreocunha/Esquematico_Tranca`](https://github.com/andreocunha/Esquematico_Tranca) (commit `8fff8a28e26a`) | Listados; não abertos nem importados |
| `PET_Tranca_EngComp.tar.gz` | [Tutorial PT](https://www.instructables.com/Tranca-El%C3%A9trica-Com-Biometria-E-Leitor-RFID/) e [Tutorial EN](https://www.instructables.com/Electric-Door-Lock-With-Fingerprint-Scanner-and-RF/) | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| Tabelas, fotos da caixa 3D e instalação (`Esquematico_PET_Tranca.png`, `tabela_*.jpg`, `201912*.jpg`, etc.) | Tutoriais PT e EN | Referenciadas; não incorporadas |
| Fotos de loja dos componentes (`Arduino_Nano.jpg`, `Sensor_Biometrico.jpg`, etc.) | Tutoriais PT e EN | **Não importar** (imagens comerciais de terceiros) |
| Modelos 3D da caixa (impressa no FindesLab) e arquivos EAGLE da PCB | Ausentes nos repositórios auditados | Pendentes de localização junto ao grupo |
| Vídeo de demonstração | [YouTube](https://youtu.be/R6g6OCcaGnA) | Referenciado |

## Ordem de trabalho

1. Confirmar licença dos repositórios externos e das bibliotecas de terceiros.
2. Inspecionar `Esquematico_PET_Tranca.fzz` e `Esquematico_PET_Tranca_bb.png` para validar tensão 3,3 V do MFRC522 e ligação do relé/fecho HDL.
3. Remover nomes pessoais de `nomeDoUsuario.ino` caso o firmware venha a ser consolidado neste acervo.
4. Localizar os arquivos da PCB (EAGLE) e da caixa 3D junto à equipe, se ainda disponíveis.
5. Executar e registrar [testes](testes.md).
