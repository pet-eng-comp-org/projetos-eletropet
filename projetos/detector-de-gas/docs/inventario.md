# Inventário e pendências — Detector de gás e temperatura

| Material identificado | Onde localizar | Estado local |
| --- | --- | --- |
| `gas_alert.ino` | [Repositório GitHub](https://github.com/andreocunha/Detector_Vazamento_Gas_ESP-01_IFTTT) (commit `a3b6b64201b0`, blob `dfb8b90d182e2f8d2e7f85ac02b1d9a1ee7ec046`) | Lido; não importado (sem arquivo `LICENSE` no repositório) |
| `README.md` (guia IFTTT) | Mesmo repositório (blob `3fea906470e0...`) | Lido; não importado |
| `GASKicad/` (40 arquivos: `GAS.sch`, `GAS.kicad_pcb`, `GAS.pro`, footprints `.pretty`, modelos 3D `.step`/`.stl`/`.FCStd`/`.SLDPRT`) | Mesmo repositório | Listados e inventariados; não abertos nem auditados quanto à licença de modelos 3D |
| `.github/1.png`..`6.png`, `.github/Modelo_3D.gif`, `exemplo.jpg` | Mesmo repositório | Referenciados; não incorporados |
| `Detector_Vazamento_Gas.fzz` | [Tutorial PT](https://www.instructables.com/Detector-De-Vazamento-De-G%C3%A1s-E-Altas-Temperaturas/) e [Tutorial EN](https://www.instructables.com/Gas-Leak-and-High-Temperatures-Detector/) | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `gas_alert.ino` (anexo) | Tutoriais PT e EN | Referenciado; download direto sem sessão retorna HTTP 403 (disponível no GitHub) |
| `detector.brd` | Tutorial PT | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| Fotos de componentes, capturas e PCB | Tutoriais PT e EN | Referenciadas; não incorporadas |
| Vídeo de demonstração | [YouTube](https://www.youtube.com/watch?v=7A-mquzERpM) | Referenciado |

## Ordem de trabalho

1. Auditar licenças do repositório externo (incluindo os arquivos 3D de terceiros em `GASKicad/*.snapshot.*`) e resolver divergência CC BY 4.0 vs. CC0 dos tutoriais.
2. Abrir `GASKicad/GAS.sch`, `GAS.kicad_pcb` e `detector.brd` para conferir se há proteção de nível 5 V → 3,3 V e compatibilidade física com o módulo MQ-9.
3. Atualizar `gas_alert.ino` para API atual de `ESP8266HTTPClient` e endpoint de notificação ativo.
4. Executar testes de bancada seguros e registrar evidências em [testes](testes.md).
