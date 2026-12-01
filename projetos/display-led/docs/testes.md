# Roteiro e registro de testes — Display LED matriz 8×32

Use este checklist para validar sua montagem passo a passo antes de instalar o painel na parede ou porta.

> [!NOTE]
> Todos os casos abaixo permanecem como **Pendente / Não executado** neste repositório até que um integrante realize o ensaio em bancada e registre o ambiente e os resultados reais.

## Ambiente do teste (preencha ao executar)

- Data, responsável e revisor: pendentes.
- Revisão do firmware (`DISPLAY_PET.ino`) e do circuito: pendentes.
- Placa, fonte 5 V e variante do módulo MAX7219: pendentes.
- Versão da Arduino IDE/CLI, core `esp8266` e bibliotecas (`FC16`, `LedControlSPIESP8266`, `ESPAsyncTCP`, `ESPAsyncWebServer`): pendentes.

| ID | O que testar | Resultado esperado | Resultado observado | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| T01 | Compilar `DISPLAY_PET.ino` para `NodeMCU 1.0 (ESP-12E Module)` | Compilação concluída; anotar eventuais avisos | Não executado | Pendente | — |
| T02 | Gravar na placa com Wi-Fi ligado e abrir Monitor Serial (`115200` baud) | Exibe IP local no serial e a mensagem `"Ligado"` percorre a matriz | Não executado | Pendente | — |
| T03 | Abrir `http://<IP>/` sem digitar usuário e senha | Navegador solicita autenticação HTTP | Não executado | Pendente | — |
| T04 | Autenticar e clicar em cada botão (`/0`, `/1`, `/2`, `/3`) | Cada frase correspondente aparece e rola corretamente nos 4 módulos | Não executado | Pendente | — |
| T05 | Clicar em **LIMPAR DISPLAY** (`/4`) | Mensagem deixa de aparecer no display | Não executado | Pendente | — |
| T06 | Tentar acessar `http://<IP>/0` diretamente sem login | Acesso negado (`401`); display não muda | Não executado | Pendente | — |
| T07 | Desligar e religar o circuito | Reconecta ao Wi-Fi e volta a exibir `"Ligado"` | Não executado | Pendente | — |
| T08 | Ligar sem rede Wi-Fi disponível | Observar o bloqueio no laço de conexão inicial (limitação conhecida) | Não executado | Pendente | — |
| T09 | Derrubar e religar o roteador Wi-Fi durante o uso | Verificar se reconecta sozinho ou se exige reinício | Não executado | Pendente | — |

Após executar os testes na bancada, registre fotos/logs (sem senhas!) e atualize o estado no `README.md` e no catálogo principal.
