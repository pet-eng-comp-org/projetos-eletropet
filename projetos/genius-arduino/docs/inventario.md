# Inventário e pendências — Jogo Genius com Arduino

| Material identificado | Onde localizar | Estado local |
| --- | --- | --- |
| Repositório `jogo_genius` | `https://gitlab.com/petengcomp/eletropet/jogo_genius` | Verificado em 01/12/2026: **HTTP 404** (indisponível) |
| `Genius-PCB-SCHEMATIC-BREADBOARD.fzz` | [Tutorial no Instructables](https://www.instructables.com/Jogo-Genius-Com-Arduino/) (anexado nos passos 2 e 7) | Referenciado; download direto sem sessão retorna HTTP 403 (CloudFront) |
| `codigopt1.png` a `codigopt8.png` | Mesmo tutorial (passos 3 a 6) | Referenciadas; não incorporadas (fonte alternativa para eventual recuperação do código) |
| `montagem-BREADBOARD.png`, `montagem-SCHEMATIC.png`, `montagem-PCB.png`, `pcb-3d-front.png`, `pcb-3d-back.png` | Mesmo tutorial | Referenciadas; não incorporadas |
| Fotos de componentes (`placa_uno_...jpg`, `cfr-25jb-1k0.jpg`, `1200px-LEDs.jpg`, `6088-11684317.jpg`, `buzzer_5v.jpg`) | Mesmo tutorial | **Não importar** (imagens comerciais de terceiros) |

## Ordem de trabalho

1. Buscar backup do repositório `petengcomp/eletropet/jogo_genius` junto ao grupo ou transcrever o código a partir de `codigopt1..8.png`.
2. Baixar `Genius-PCB-SCHEMATIC-BREADBOARD.fzz` autenticado no Instructables e conferir a pinagem completa.
3. Confirmar licença do tutorial (CC BY 4.0 vs. CC BY-NC-SA 4.0).
4. Compilar, montar em protoboard e executar os testes em [testes](testes.md).
