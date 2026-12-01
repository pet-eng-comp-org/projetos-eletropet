# Inventário e pendências — Sensor de ré

| Material identificado | Onde localizar | Estado local |
| --- | --- | --- |
| `Código_SensorPET.ino` | [Repositório `BellaGratts/SensorDeRe`](https://github.com/BellaGratts/SensorDeRe) (commit `3fbbb2fd422f`, blob `d4b431e294...`) | Lido; não importado (sem arquivo `LICENSE`) |
| `Esquematico_SensorPET.jpg` | Mesmo repositório (blob `974f25b471...`) e [Tutorial no Instructables](https://www.instructables.com/Sensor-De-R%C3%A9/) | Referenciado; não aberto/importado |
| `README.md` | Mesmo repositório (blob `7350035375...`) | Lido; não importado |
| Simulação Tinkercad | [Projeto no Tinkercad](https://www.tinkercad.com/things/aId6H0RIsX6) | Referenciado; não inspecionado |
| Capturas de código e vídeo (`image.png`, `image (1).png`, `image (2).png`, `Sensor de Ré`) | [Tutorial no Instructables](https://www.instructables.com/Sensor-De-R%C3%A9/) | Referenciados; não incorporados |
| Fotos de loja dos componentes (`display.jpg`, `ultra.jpg`, `leds.jpg`, etc.) | Mesmo tutorial | **Não importar** (imagens comerciais de terceiros) |

## Ordem de trabalho

1. Confirmar licença de `BellaGratts/SensorDeRe` e do tutorial (CC BY 4.0 vs. CC BY-NC-SA 4.0).
2. Inspecionar `Esquematico_SensorPET.jpg` / Tinkercad para confirmar resistores do LCD e buzzer.
3. Decidir sobre reativação de `tone` e correções de LCD/`pulseIn`, e executar [testes](testes.md).
