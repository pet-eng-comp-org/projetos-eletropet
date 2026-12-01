# Contador de pessoas

Construa um contador de fluxo de pessoas em tempo real com monitoramento de temperatura e umidade para exibir em uma página web. Desenvolvido pelo **EletroPET** para a sala do PET Engenharia de Computação da Ufes, o projeto combina um **NodeMCU ESP8266**, **dois sensores infravermelhos de obstáculo** (para detectar entrada e saída pela ordem de passagem), um sensor **DHT11** e um servidor **Node.js com WebSocket**.

| Informação | Detalhe |
| --- | --- |
| Plataforma | NodeMCU ESP8266 + Node.js (`express`, `ws`) + HTML/CSS/JS |
| Nível sugerido | Intermediário (IoT + WebSocket + servidor local) |
| Demonstração em vídeo | [YouTube — Contador de Pessoas em funcionamento](https://www.youtube.com/watch?v=T7nUnCJYHRc) |
| Firmware neste repositório | [firmware/websocket_nodemcu/websocket_nodemcu.ino](firmware/websocket_nodemcu/websocket_nodemcu.ino) |
| Aplicação web neste repositório | [software/websocket_web_page/](software/websocket_web_page/index.js) |
| Esquemático neste repositório | [hardware/esquemas/ContadorDePessoas.fzz](hardware/esquemas/ContadorDePessoas.fzz) |
| Tutorial no Instructables | [Instructables (PT)](https://www.instructables.com/Contador-De-Pessoas/) · [Instructables (EN)](https://www.instructables.com/People-Counter/) |
| Estado neste acervo | Em elaboração; revisão pendente · Validação técnica: Não verificado |

## Prévia do circuito

![Esquemático do Contador de Pessoas](hardware/esquemas/ContadorDePessoas.png)

## O que você vai precisar

- **1× Placa NodeMCU ESP8266**
- **2× Sensores de obstáculo reflexivo infravermelho (IR)**
- **1× Sensor de temperatura e umidade DHT11**
- Protoboard, jumpers, fonte 5 V (via cabo USB ou PCB) e suporte para alinhar os dois sensores na porta

Veja a lista completa com especificações e observações em [materiais.csv](materiais.csv).

## Passo a passo para replicar

1. **Separe os componentes:** confira os sensores, resistores/jumpers e alimentação em [materiais.csv](materiais.csv).
2. **Monte o circuito e posicione os sensores:** ligue os dois sensores IR em `D6` e `D7` e o DHT11 em `D3` (`GPIO0`) seguindo o esquemático e os alertas de tensão em [docs/montagem.md](docs/montagem.md).
3. **Suba o servidor Node.js e grave o firmware:** configure o servidor local, defina seu Wi-Fi e o IP do servidor em [firmware/websocket_nodemcu/websocket_nodemcu.ino](firmware/websocket_nodemcu/websocket_nodemcu.ino) e grave o NodeMCU conforme [docs/software.md](docs/software.md).
4. **Teste entrada, saída e leitura climática:** valide cada etapa na bancada seguindo [docs/testes.md](docs/testes.md).

## Como funciona na prática

- **Entrada (`Sensor1` → `Sensor2`):** quando alguém passa primeiro pelo `Sensor1` (`D6`) e depois pelo `Sensor2` (`D7`), `qtdPessoas` aumenta em `1`.
- **Saída (`Sensor2` → `Sensor1`):** quando passa na ordem inversa, `qtdPessoas` diminui em `1` (nunca abaixo de `0`).
- **Painel Web:** sempre que muda a contagem, a temperatura ou a umidade, o NodeMCU envia uma string CSV (`temp,umid,Dia - HH:MM:SS,qtdPessoas`) via WebSocket para o servidor Node.js, que atualiza automaticamente todas as abas abertas no navegador.

## Dicas e pontos de atenção antes de montar

> [!WARNING]
> **Atenções importantes ao replicar:**
> 1. **Atenção aos 3,3 V nos sensores IR:** os pinos do NodeMCU operam em **3,3 V**; confirme se os seus módulos IR funcionam alimentados em 3,3 V ou use divisor resistivo nas entradas `D6` e `D7` se alimentá-los em 5 V.
> 2. **Configure seu Wi-Fi e IP local antes de gravar:** no firmware local já substituímos o antigo host do Heroku e removemos credenciais antigas por placeholders (`SUA_REDE_WIFI`, `192.168.0.100`) — ajuste para a sua rede em [docs/software.md](docs/software.md).
> 3. **Biblioteca WebSocket correta:** apesar de o texto do Instructables citar `socket.io`, o código usa WebSocket puro (`ws` no Node.js e `WebSocketsClient.h` no NodeMCU).

## Referências e transparência

- [Inventário completo de arquivos e pendências](docs/inventario.md)
- [Créditos, fontes e situação de licenças](CREDITOS.md)

> [!NOTE]
> Validação técnica atual: **Não verificado** neste repositório até o registro dos ensaios na bancada em [docs/testes.md](docs/testes.md).

[Voltar ao catálogo](../../README.md)
