# Matador de mosquitos

Armadilha eletromecânica de baixo custo projetada para ambientes internos (como salas da Ufes): utiliza seis LEDs ultravioleta para atrair os insetos, uma ventoinha (*cooler* 12 V) montada para gerar fluxo de sucção para baixo e um compartimento inferior com tela mosqueteira para retenção.

| Campo | Estado |
| --- | --- |
| Documentação | Em elaboração; revisão pendente |
| Validação técnica | Não verificado |
| Responsável atual | A definir pelo EletroPET |
| Preparação documental | 01/12/2026 |
| Plataforma | Circuito CC 12 V (sem microcontrolador) |

## Navegação

- [Materiais](materiais.csv)
- [Montagem e segurança elétrica](docs/montagem.md)
- [Plano e registro de testes](docs/testes.md)
- [Inventário de arquivos e pendências](docs/inventario.md)
- [Créditos e fontes](CREDITOS.md)

## Software e configuração

**Não aplicável.** Este projeto é puramente eletromecânico (alimentação 12 V CC, chave liga/desliga, ventoinha e conjunto de LEDs UV com resistores), não contendo microcontrolador, firmware ou aplicação auxiliar.

## Funcionamento identificado

Pela leitura do tutorial [Matador De Mosquitos](https://www.instructables.com/Matador-De-Mosquitos/):

1. O recipiente cilíndrico fosco é cortado a um terço da base (de cabeça para baixo) e recebe a ventoinha de 12 V fixada internamente com fluxo de ar apontado para baixo.
2. Seis LEDs ultravioleta são montados de forma distribuída em um suporte circular superior (no tutorial, um pote de iogurte reutilizado) com resistores de 470 Ω.
3. Os ramos dos LEDs e a ventoinha são ligados em paralelo através de uma chave gangorra à fonte de 12 V.
4. Na parte inferior com tampa, uma abertura coberta com tela mosqueteira retém os insetos sugados pelo fluxo de ar.

Não houve montagem nem ensaio físico nesta etapa.

## Limitações e pendências conhecidas

- **Ausência de esquema elétrico formal:** o tutorial descreve a ligação em texto e fotos, sem esquemático vetorial. Em especial, é necessário deixar explícito que cada LED UV em 12 V deve possuir resistor individual (não compartilhar um único resistor entre múltiplos LEDs em paralelo).
- **Segurança mecânica e óptica:** as pás da ventoinha não possuem grade de proteção no arranjo básico e LEDs UV não devem ser observados diretamente a curta distância.
- **Eficácia dependente do ambiente:** o tutorial observa a necessidade de múltiplas unidades em pontos estratégicos e não apresenta medição quantitativa controlada.

## Pendências prioritárias

- [ ] Elaborar esquema elétrico simples (`.png`/`.svg`) confirmando 1 resistor de 470 Ω por LED em 12 V.
- [ ] Conferir corrente total da ventoinha + 6 LEDs frente à capacidade da fonte de 12 V e da chave gangorra.
- [ ] Prever grade ou anteparo mecânico na ventoinha e isolamento adequado das emendas/soldas.
- [ ] Executar e registrar os testes em [testes](docs/testes.md).

[Voltar ao catálogo](../../README.md)
