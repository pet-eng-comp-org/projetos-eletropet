# Software — Display LED

## Fonte consultado

[DISPLAY_PET.ino](https://github.com/joanavloureiro/Display_LED_matriz/blob/main/DISPLAY_PET.ino), no repositório referenciado pelo tutorial. Não foi copiado para este pacote. O blob consultado está identificado em CREDITOS.md.

## Dependências encontradas no sketch

| Cabeçalho | Uso | Versão validada |
| --- | --- | --- |
| LedControlSPIESP8266.h | Controle da matriz | Pendente |
| FC16_Font.h e FC16.h | Fonte e interface do display | Pendente |
| ESP8266WiFi.h | Rede Wi-Fi no ESP8266 | Core pendente |
| ESPAsyncTCP.h | Transporte assíncrono no ESP8266 | Pendente |
| ESPAsyncWebServer.h | Servidor web | Pendente |

Há um ramo condicional para ESP32 com WiFi.h e AsyncTCP.h, mas isso não comprova compatibilidade com ESP32. O alvo documental deste piloto é NodeMCU ESP8266.

O repositório contém dois ZIPs de bibliotecas. Seus nomes e locais estão no inventário; o conteúdo, as versões e as licenças ainda devem ser conferidos. Não assumir que instalar a versão mais recente de cada dependência reproduzirá o projeto original.

## Configurações identificadas

| Configuração | Comportamento identificado |
| --- | --- |
| Rede e senha Wi-Fi | Definidas no sketch; configurar localmente |
| Usuário e senha da página | Definidos no sketch; usar valores próprios no ambiente de teste |
| Porta HTTP | 80 |
| Monitor serial | 115200 baud |
| Seleção da matriz | D8 |
| Módulos | 4 |
| Intervalo entre atualizações | 150 ms |

Para uma futura importação, recomenda-se separar configurações privadas do fonte versionado e disponibilizar um exemplo. Essa alteração ainda não foi implementada e o original não lê automaticamente um arquivo `secrets.h`.

## Roteiro de preparação — ainda não executado

1. Recuperar o sketch e verificar os direitos de incorporação.
2. Na futura pasta `firmware/DISPLAY_PET/`, manter o arquivo principal `DISPLAY_PET.ino`.
3. Instalar o suporte à placa ESP8266 no ambiente Arduino e registrar a versão exata do core, da IDE e o alvo selecionado.
4. Recuperar as bibliotecas e registrar versões/revisões e origem.
5. Configurar Wi-Fi e acesso web apenas no ambiente local.
6. Compilar, guardar o resultado e corrigir eventuais incompatibilidades antes de gravar.
7. Com o circuito conferido, gravar na placa e abrir o monitor serial a 115200 baud.
8. Após conectar ao Wi-Fi, obter o endereço IP pelo serial e acessar a página no navegador da mesma rede.
9. Executar o plano de testes.

## Comandos da interface identificados no código

| Caminho | Ação prevista |
| --- | --- |
| `/` | Página principal autenticada |
| `/0` | Mensagem de reunião |
| `/1` | Mensagem de almoço |
| `/2` | Mensagem de sala vazia |
| `/3` | Mensagem de boas-vindas |
| `/4` | Limpeza da mensagem |

Esses caminhos descrevem o fonte consultado e não foram testados. O código também contém rotas auxiliares para saída e atualização de uma saída digital; a necessidade desse trecho deve ser revista na manutenção.
