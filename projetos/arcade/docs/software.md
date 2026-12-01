# Software e configuração — Arcade de jogos antigos

Este projeto não exige programação de código próprio: toda a interface de jogos e leitura dos controles USB é feita pelo **RetroPie** instalado no cartão microSD do Raspberry Pi.

## 1. O que você precisa baixar

- **Imagem do RetroPie:** baixe em [retropie.org.uk/download](https://retropie.org.uk/download/) selecionando **exatamente** a versão do seu Raspberry Pi (no tutorial original: **Raspberry Pi 1 / Zero**).
- **Gravador de imagem:** [Raspberry Pi Imager](https://www.raspberrypi.com/software/) ou BalenaEtcher para gravar o arquivo no cartão microSD.
- **Jogos de teste:** utilize apenas jogos livres (*homebrew*) ou títulos adquiridos legalmente através das empresas fornecedoras.

> [!WARNING]
> Não hospede nem envie ROMs protegidas por direitos autorais para este repositório.

## 2. Passo a passo de instalação e configuração

1. **Grave o RetroPie no cartão microSD:** extraia o arquivo baixado (`.img.gz`) ou selecione-o diretamente no Raspberry Pi Imager e grave no cartão microSD (>= 16 GB).
2. **Faça o primeiro boot:** insira o cartão no Raspberry Pi, conecte o controlador USB arcade e o monitor HDMI, e ligue a fonte de 5 V.
3. **Mapeie o joystick e os botões (*Configure Input*):**
   - Na primeira inicialização, o **EmulationStation** exibirá a tela `WELCOME — HOLD A BUTTON ON YOUR DEVICE TO CONFIGURE IT`.
   - Segure qualquer botão do seu arcade por alguns segundos para iniciar.
   - Pressione cada direção do joystick e cada botão na ordem pedida na tela (para funções que seu gabinete não tiver, como analógicos extras, basta segurar qualquer botão já configurado por ~2 s para pular).
4. **Adicione seus jogos legais:** transfira os arquivos para as pastas do console correspondente no RetroPie (via pendrive USB formatado em FAT32 com pasta `retropie/` ou pela rede local/SSH) e reinicie o EmulationStation.
5. **Desligue sempre com segurança:** use **Start → Quit → Shutdown System** antes de cortar a energia da tomada.
