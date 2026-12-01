# Matador de mosquitos

Construa uma armadilha eletromecânica de baixo custo usando **6 LEDs ultravioleta** para atrair mosquitos, uma **ventoinha (*cooler*) de 12 V** para gerar sucção para baixo e uma câmara inferior com tela mosqueteira para retenção dos insetos. Não usa microcontrolador nem programação.

| Informação | Detalhe |
| --- | --- |
| Plataforma | Circuito CC 12 V (sem microcontrolador / sem software) |
| Nível sugerido | Iniciante (corte de recipiente plástico, solda simples e ligação em 12 V) |
| Demonstração em vídeo | [YouTube — Matador de Mosquitos em funcionamento](https://www.youtube.com/watch?v=ppOH6jXPSS0) |
| Tutorial original | [Instructables — Matador De Mosquitos](https://www.instructables.com/Matador-De-Mosquitos/) |
| Estado neste acervo | Em elaboração; revisão pendente · Validação técnica: Não verificado |

## O que você vai precisar

- **6× LEDs ultravioleta** (5 mm) + **6× Resistores de 470 Ω** (1/4 W ou 1/2 W — um por LED)
- **1× Cooler de computador 12 V**
- **1× Fonte de alimentação 12 V CC** (>= 1 A) + **1× Chave gangorra** (liga/desliga)
- **1× Pote cilíndrico fosco** (diâmetro interno igual ou maior que a diagonal do cooler), **1× pote menor** (ex.: iogurte) para fixar os LEDs, **tela mosqueteira**, fios, arame/abraçadeiras e fita isolante ou *silver tape*

Veja a lista estruturada em [materiais.csv](materiais.csv).

## Passo a passo para replicar

1. **Separe os componentes e recipientes:** confira todos os materiais e a especificação dos resistores individuais em [materiais.csv](materiais.csv).
2. **Monte o corpo mecânico e o circuito 12 V:** corte o pote fosco, posicione o cooler soprando **para baixo**, solde os 6 LEDs UV com resistores de 470 Ω e ligue à fonte 12 V pela chave seguindo [docs/montagem.md](docs/montagem.md).
3. **Software e configuração:** **não aplicável** — o projeto é puramente elétrico/mecânico (sem microcontrolador ou firmware).
4. **Teste na bancada:** confira polaridade, sentido do fluxo de ar e aquecimento dos resistores usando [docs/testes.md](docs/testes.md).

## Como usar

1. Posicione a armadilha em um ponto estratégico do ambiente interno, de preferência em local com pouca luz concorrente à noite.
2. Acione a chave gangorra para ligar os LEDs UV e o cooler.
3. Para esvaziar ou limpar a câmara inferior, desligue a chave, retire a tampa inferior com tela mosqueteira e descarte os insetos capturados.

## Dicas e pontos de atenção

- **Use 1 resistor de 470 Ω por LED (em 12 V):** nunca ligue vários LEDs em paralelo dividindo um único resistor. Um resistor de 470 Ω por LED garante cerca de `18,5 mA` em 12 V (`~0,16 W`), evitando sobrecarga.
- **Pote fosco funciona melhor:** se o recipiente for transparente, a luz UV vaza para os lados errados; um pote fosco concentra a atração perto da entrada de sucção do cooler.
- **Proteja as mãos:** caso a ventoinha fique acessível por cima ou pelos lados, instale uma grade simples de proteção.

## Referências e transparência

- [Inventário de fotos e pendências](docs/inventario.md)
- [Créditos, fontes e situação de licenças](CREDITOS.md)

> [!NOTE]
> Validação técnica atual: **Não verificado** neste repositório até o registro dos ensaios na bancada em [docs/testes.md](docs/testes.md).

[Voltar ao catálogo](../../README.md)
