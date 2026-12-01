# Display LED matriz 8×32 com NodeMCU

Projeto de sinalização para a sala do PET: uma matriz de LEDs apresenta mensagens selecionadas por uma página web na rede local. O tutorial original utiliza NodeMCU ESP8266 e matriz MAX7219.

| Campo | Estado |
| --- | --- |
| Documentação | Piloto documentado; revisão pendente |
| Validação técnica | Não verificado |
| Responsável atual | A definir pelo EletroPET |
| Preparação documental | 09/11/2026 |
| Fontes locais de firmware/CAD | Ainda não importadas |

## Navegação

- [Materiais](materiais.csv)
- [Montagem e conferências pendentes](docs/montagem.md)
- [Software, dependências e configuração](docs/software.md)
- [Plano e registro de testes](docs/testes.md)
- [Inventário de arquivos e pendências](docs/inventario.md)
- [Créditos e fontes](CREDITOS.md)

## Funcionamento identificado

A leitura do sketch original mostra quatro módulos de matriz, controle de seleção em D8 e atualização periódica do texto. Após conectar ao Wi-Fi, o programa inicia o display, mostra uma mensagem inicial e disponibiliza uma página HTTP com autenticação. Os botões selecionam mensagens predefinidas ou limpam o display.

Não houve compilação nem teste em hardware. Esta descrição registra o comportamento previsto pelo fonte consultado; as conexões completas e as versões compatíveis ainda precisam ser confirmadas.

## Como avançar para a reprodução

1. Recuperar os materiais relacionados no inventário, registrando revisão, origem e licença.
2. Conferir a alimentação e os sinais de dados/clock no esquema e na biblioteca antes de montar.
3. Preparar o ambiente seguindo o roteiro de software, preenchendo as versões ainda desconhecidas.
4. Executar os casos de teste e registrar resultados.

## Limitações identificadas por leitura

- O sketch aguarda a conexão Wi-Fi em um laço antes de iniciar o display; o comportamento sem rede precisa ser verificado.
- O serviço usa HTTP na porta 80. A autenticação existente não fornece criptografia de transporte; a documentação atual se limita ao uso em rede local.
- Dependências e core não têm versões validadas nesta entrega.
- Os fontes e anexos ainda estão nas referências externas; este pacote documental não é um projeto compilável.

## Pendências prioritárias

- [ ] Confirmar licenças e incorporar os arquivos necessários.
- [ ] Verificar esquema e alimentação; completar pinagem e lista de materiais.
- [ ] Registrar versões e verificar compilação.
- [ ] Testar mensagens, autenticação, reinicialização e ausência de Wi-Fi.
- [ ] Registrar revisor e responsável pela manutenção.

[Voltar ao catálogo](../../README.md)
