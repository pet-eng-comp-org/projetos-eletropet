# Software — Arcade de jogos antigos

## Escopo de software

Este projeto não possui firmware próprio de microcontrolador. A camada de software baseia-se na instalação e configuração do sistema **RetroPie** no Raspberry Pi.

## Dependências identificadas

| Componente | Origem | Observação |
| --- | --- | --- |
| Imagem do sistema RetroPie | [retropie.org.uk/download](https://retropie.org.uk/download/) | Selecionar exatamente a imagem correspondente ao modelo de Raspberry Pi (no tutorial original: **Raspberry Pi 1 / Zero**) |
| Ferramenta de gravação de cartão SD | Raspberry Pi Imager ou equivalente | Para gravar a imagem no cartão microSD |
| Jogos / ROMs | Fontes legais / oficiais ou jogos livres (*homebrew*) | **Proibido** hospedar ou distribuir ROMs com direitos autorais neste repositório |

## Roteiro de configuração — ainda não executado

1. Baixar a imagem do RetroPie correspondente ao modelo de Raspberry Pi utilizado (`Pi 1 / Zero` ou outro modelo selecionado na revisão).
2. Gravar a imagem no cartão microSD e inseri-lo no Raspberry Pi com o monitor e o controlador USB arcade conectados.
3. Realizar o primeiro boot e completar a tela inicial de mapeamento (*Configure Input*) do EmulationStation pressionando cada direção do joystick e cada botão na ordem solicitada.
4. Transferir apenas jogos livres ou adquiridos legalmente para os diretórios correspondentes do RetroPie e configurar idioma/áudio/saída de vídeo conforme o monitor utilizado.
5. Registrar no documento de testes as versões da imagem do RetroPie e o modelo exato de Raspberry Pi validado.
