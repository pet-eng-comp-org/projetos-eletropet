# Contador de pessoas

Sistema IoT para a sala do PET Engenharia de Computação da Ufes que contabiliza a quantidade de pessoas no ambiente e mede temperatura e umidade, enviando os dados em tempo real via WebSocket para um servidor web e uma página de monitoramento.

| Campo | Estado |
| --- | --- |
| Documentação | Em elaboração; revisão pendente |
| Validação técnica | Não verificado |
| Responsável atual | A definir pelo EletroPET |
| Preparação documental | 01/12/2026 |
| Plataforma | NodeMCU ESP8266 + Node.js (`express`, `ws`) + HTML/CSS/JS |
| Fontes locais de firmware/software/CAD | Ainda não importadas |

## Navegação

- [Materiais](materiais.csv)
- [Montagem e segurança elétrica](docs/montagem.md)
- [Software, firmware e configuração](docs/software.md)
- [Plano e registro de testes](docs/testes.md)
- [Inventário de arquivos e pendências](docs/inventario.md)
- [Créditos e fontes](CREDITOS.md)

## Funcionamento identificado

A leitura direta dos fontes em `andreocunha/Contador_de_Pessoas` mostra três subsistemas integrados:

1. **Firmware (`websocket_nodemcu.ino`):** conecta o NodeMCU ao Wi-Fi, sincroniza o horário via NTP (`pool.ntp.org`, fuso UTC-3), lê dois sensores infravermelhos de obstáculo (`Sensor1` em `D6` e `Sensor2` em `D7`) para identificar a direção de passagem (entrada incrementa `qtdPessoas`; saída decrementa até o mínimo de `0`) e lê temperatura e umidade pelo sensor DHT11 (instanciado no pino `0` / `D3`). Os dados são enviados como string CSV (`temperatura,umidade,dia - hora,qtdPessoas`) via WebSocket.
2. **Backend (`websocket_web_page/index.js`):** servidor HTTP com `express` servindo a pasta `public/` e servidor WebSocket (`ws`) que armazena a última string recebida na variável `dados` e a reenvia periodicamente (a cada 100 ms) para os clientes conectados.
3. **Frontend (`websocket_web_page/public/`):** página estática (`index.html`, `styles.css`, `index.js`) que abre conexão WebSocket e atualiza os elementos `#data`, `#contador`, `#temp` e `#umidade` no navegador.

Não houve compilação, execução do servidor Node.js nem teste físico em hardware nesta etapa.

## Como avançar para a reprodução

1. Conferir licenças do repositório externo e decidir entre manter a fonte externa ou importar os códigos para `firmware/`, `software/` e `hardware/`.
2. Abrir `ContadorDePessoas.fzz` e `sensorpessoas.brd` para confirmar a alimentação dos sensores IR e do DHT11 (atenção aos níveis de 3,3 V vs. 5 V no ESP8266).
3. Remover credenciais reais do `.ino`, parametrizar o endereço do servidor WebSocket (atualmente apontado para um app legado do Heroku) e configurar versões das bibliotecas.
4. Compilar o firmware, subir o servidor Node.js localmente e executar os casos de teste em [testes](docs/testes.md).

## Limitações e riscos identificados por leitura

- **Credenciais expostas na origem:** o `websocket_nodemcu.ino` original contém SSID e senha de rede Wi-Fi hardcoded; na migração, esses valores não foram reproduzidos e devem ser isolados em arquivo local ignorado pelo Git (`secrets.h`).
- **Host Heroku legado:** tanto o `.ino` (`contador-de-pessoas.herokuapp.com`, porta 80) quanto `public/index.js` (`wss://contador-de-pessoas.herokuapp.com/`) apontam para uma instância legada do Heroku (cujo plano gratuito foi encerrado em 2022), exigindo atualização de host/porta para execução atual.
- **Divergência entre texto do tutorial e código:** os tutoriais PT/EN mencionam `socket.io`, porém o código publicado no GitHub utiliza `ws` no backend, `WebSocket` nativo no navegador e `WebSocketsClient.h` no NodeMCU.
- **Pino de boot no DHT11 e laço bloqueante:** o firmware instancia `DHT dht(0, DHT11)` (`GPIO0` / `D3`, pino de boot do ESP8266) e utiliza `while (1)` sem `yield()` na rotina `contaPessoas()`, o que pode provocar acionamento de watchdog (WDT) se ambos os sensores ficarem bloqueados continuamente.
- **Vazamento de intervalo e ausência de TLS/autenticação:** no `index.js` do backend, `setInterval` é criado por conexão sem `clearInterval` no evento `close`, e não há autenticação para impedir que qualquer cliente WebSocket sobrescreva `dados`.

## Pendências prioritárias

- [ ] Confirmar licenças e definir se o código será mantido na fonte externa ou consolidado neste repositório.
- [ ] Inspecionar `ContadorDePessoas.fzz` e `sensorpessoas.brd` para confirmar alimentação e pinagem completa.
- [ ] Isolar credenciais Wi-Fi e atualizar endereço do servidor WebSocket antes de compilar.
- [ ] Verificar versões do core ESP8266, bibliotecas Arduino e compatibilidade do Node.js atual com `express` / `ws`.
- [ ] Executar testes de contagem bidirecional, leitura DHT11, reconexão WebSocket e registro de evidências.

[Voltar ao catálogo](../../README.md)
