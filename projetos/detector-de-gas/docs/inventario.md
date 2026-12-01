# Inventário e pendências — Detector de gás e temperatura

| Material identificado | Onde localizar | Estado local |
| --- | --- | --- |
| `gas_alert.ino` | [firmware/gas_alert/gas_alert.ino](../firmware/gas_alert/gas_alert.ino) | Consolidado localmente com placeholders seguros |
| Projeto KiCad (`GAS.pro`, `GAS.sch`, `GAS.kicad_pcb`, `GAS.pretty/*`) | [hardware/pcb/GASKicad/](../hardware/pcb/GASKicad/GAS.pro) | Consolidado localmente (sem `.DS_Store`, backups nem pacotes CAD 3D de terceiros) |
| `Detector_Vazamento_Gas.fzz` | [Tutorial PT](https://www.instructables.com/Detector-De-Vazamento-De-G%C3%A1s-E-Altas-Temperaturas/) e [Tutorial EN](https://www.instructables.com/Gas-Leak-and-High-Temperatures-Detector/) | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `detector.brd` | Tutorial PT | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| Fotos de componentes e capturas | Tutoriais PT e EN | Referenciadas; não incorporadas |
| Vídeo de demonstração | [YouTube](https://www.youtube.com/watch?v=7A-mquzERpM) | Referenciado |

## Próximos passos

1. Exportar visualização em PDF/PNG de `GAS.sch` e `GAS.kicad_pcb` para `hardware/esquemas/` para facilitar conferência sem abrir o KiCad.
2. Conferir a necessidade de divisor de nível entre MQ-9 e `GPIO2` e validar compilação/testes em [testes](testes.md).
