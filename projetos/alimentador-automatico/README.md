# Alimentador automático com ATtiny85

Relógio temporizado de baixo consumo baseado no microcontrolador ATtiny85, com display OLED 0,96", dois botões de ajuste e alimentação por pilha tipo botão (CR2032), projetado para acionar um relé e um motor *vibracall* em horários programados para dispensar ração (como em aquários).

| Campo | Estado |
| --- | --- |
| Documentação | Em elaboração; revisão pendente |
| Validação técnica | Não verificado |
| Responsável atual | A definir pelo EletroPET |
| Preparação documental | 01/12/2026 |
| Plataforma | ATtiny85 (programável via Arduino IDE / ISP) |
| Fontes locais de firmware/CAD | Ainda não importadas (repositório GitHub em HTTP 404) |

## Navegação

- [Materiais](materiais.csv)
- [Montagem e segurança elétrica](docs/montagem.md)
- [Software e programação do ATtiny85](docs/software.md)
- [Plano e registro de testes](docs/testes.md)
- [Inventário de arquivos e pendências](docs/inventario.md)
- [Créditos e fontes](CREDITOS.md)

## Funcionamento identificado

Pela leitura conjunta dos tutoriais em português ([Alimentador Automático Usando ATtiny85](https://www.instructables.com/Alimentador-Autom%C3%A1tico-Usando-ATtiny85/)) e em inglês ([Automatic Pet Feeder Using AtTiny85](https://www.instructables.com/Automatic-Pet-Feeder-Using-AtTiny85/)):

1. O ATtiny85 mantém a contagem de hora/data e exibe as informações em um display OLED 0,96" (tipicamente interface I2C).
2. Dois botões táteis permitem ajustar o horário de referência no relógio.
3. Conforme descrito na versão em inglês (Passo 4), ao atingir o horário programado (`12:00 am` no exemplo original), o circuito aciona um relé que liga um motor *vibracall* para liberar a ração.
4. O tutorial indica autonomia estimada de cerca de 1 ano apenas para a função relógio e cerca de 3 meses para o circuito completo alimentado pela bateria.

Não houve recuperação do firmware `attiny85watch.ino`, inspeção do conteúdo da pasta do Google Drive nem teste físico nesta etapa.

## Limitações e pendências conhecidas

- **Repositório GitHub indisponível (HTTP 404):** o link `https://github.com/andreocunha/AtTiny85_Relogio` citado nos tutoriais retornou HTTP 404 em verificação de 01/12/2026. Existe uma pasta externa no Google Drive referenciada para os desenhos EAGLE CAD, além dos anexos `.fzz`, `.brd` e `.sch` no Instructables (bloqueados com HTTP 403 sem sessão).
- **Lista resumida incompleta frente ao funcionamento descrito:** o Passo 2 lista apenas ATtiny85, OLED 0,96", pilha CR2032, placa de fenolite e 2 botões, enquanto o Passo 4 da versão em inglês menciona um **relé** e um **motor vibracall** (além da necessidade de etapa de acionamento/alimentação para a carga).
- **Divergência tripla de licenças:** o texto (PT e EN) declara CC BY 4.0, os metadados do tutorial PT registram *All Rights Reserved* (`c`) e os metadados do tutorial EN registram Domínio Público (`pd`/CC0).

## Pendências prioritárias

- [ ] Recuperar `attiny85watch.ino` e as 3 bibliotecas referenciadas (via backup do grupo ou pasta do Google Drive, se disponível).
- [ ] Baixar e abrir `RelogioATtiny85.fzz`, `relogio.sch` e `relogio.brd` para confirmar a pinagem exata (OLED, botões, relé/transistor e alimentação).
- [ ] Resolver a divergência de licenças (CC BY 4.0 vs. Copyright no PT vs. CC0 no EN) com a comissão.
- [ ] Validar consumo da bateria CR2032 frente ao estágio de potência do relé/motor e registrar os testes em [testes](docs/testes.md).

[Voltar ao catálogo](../../README.md)
