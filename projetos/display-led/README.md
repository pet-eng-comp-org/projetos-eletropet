# Display LED matriz 8×32 com NodeMCU

Monte um painel luminoso de LEDs 8×32 controlado pelo celular ou computador na mesma rede Wi-Fi. Desenvolvido pelo **EletroPET** para a porta da sala do PET Engenharia de Computação da Ufes, o projeto usa um **NodeMCU ESP8266** para hospedar uma página web protegida por senha e exibir mensagens deslizantes em uma matriz **MAX7219**.

| Informação | Detalhe |
| --- | --- |
| Plataforma | NodeMCU ESP8266 (ESP-12) |
| Nível sugerido | Intermediário (Wi-Fi + SPI + bibliotecas Arduino) |
| Demonstração em vídeo | [YouTube — Display LED em funcionamento](https://www.youtube.com/watch?v=5f4u0qrlE7Y) |
| Firmware neste repositório | [firmware/DISPLAY_PET/DISPLAY_PET.ino](firmware/DISPLAY_PET/DISPLAY_PET.ino) |
| Tutorial no Instructables | [Instructables (PT)](https://www.instructables.com/Display-LED-Matriz-8x32-Com-NodeMCU/) · [Instructables (EN)](https://www.instructables.com/8x32-LED-Matrix-Display-With-NODEMCU/) |
| Estado neste acervo | Piloto documentado; revisão pendente · Validação técnica: Não verificado |

## O que você vai precisar

- **1× Módulo matriz de LEDs 8×32 com controlador MAX7219** (4 módulos 8×8 encadeados)
- **1× Placa NodeMCU ESP8266 (ESP-12)**
- **1× Chave seletora de 2 posições (3 pinos)**
- Protoboard, jumpers, cabo micro-USB / fonte 5 V e, opcionalmente, placa PCB

Confira a lista estruturada com especificações e observações em [materiais.csv](materiais.csv).

## Passo a passo para replicar

1. **Separe os componentes:** garanta uma fonte 5 V estável e confira todos os itens em [materiais.csv](materiais.csv).
2. **Monte o circuito na protoboard:** ligue a matriz MAX7219 ao NodeMCU (pino `CS` em `D8` / GPIO15 e barramento SPI) seguindo o guia e os cuidados elétricos em [docs/montagem.md](docs/montagem.md).
3. **Instale as bibliotecas e configure o código:** abra [firmware/DISPLAY_PET/DISPLAY_PET.ino](firmware/DISPLAY_PET/DISPLAY_PET.ino), ajuste seu Wi-Fi e sua senha de acesso web e grave na placa conforme [docs/software.md](docs/software.md).
4. **Teste passo a passo:** confirme o IP no Monitor Serial (`115200` baud), faça login no navegador e valide todas as mensagens usando [docs/testes.md](docs/testes.md).

## Como usar no dia a dia

1. Ao ligar o circuito, a matriz exibe `"Ligado"` enquanto o NodeMCU se conecta ao Wi-Fi.
2. Abra o Monitor Serial a `115200` baud para descobrir o endereço IP local obtido pela placa.
3. No navegador de um celular ou computador conectado à **mesma rede Wi-Fi**, acesse `http://<IP_DO_NODEMCU>/`.
4. Informe o usuário e a senha configurados no sketch para abrir o painel **DISPLAY PET** e clique em um dos botões:
   - **BEM VINDO AO PET** (`/3`)
   - **EM REUNIAO** (`/0`)
   - **EM ALMOCO** (`/1`)
   - **SALA VAZIA** (`/2`)
   - **LIMPAR DISPLAY** (`/4`)
   - **Sair** (`/logout`)

## Dicas e pontos de atenção

- **Conexão Wi-Fi obrigatória no boot:** no código original, o NodeMCU fica aguardando o Wi-Fi conectar antes de iniciar o display (`display.begin()`). Se a rede estiver fora do ar, o painel não exibirá a mensagem inicial.
- **Uso apenas em rede local:** o servidor web roda em HTTP simples (porta `80`) com autenticação básica sem criptografia TLS; não exponha diretamente na internet e use senhas próprias na configuração.
- **Conferência de esquema/PCB:** os arquivos Fritzing/EAGLE (`displayPET.fzz`, `DisplayPET.brd`) estão anexados na página autenticada do tutorial no Instructables e ainda aguardam importação para `hardware/` — confira os pinos físicos de alimentação e da chave no `.fzz` antes da montagem definitiva.

## Referências e transparência

- [Inventário de arquivos e pendências](docs/inventario.md)
- [Créditos, fontes e situação de licenças](CREDITOS.md)

> [!NOTE]
> Este projeto atua como piloto documental do repositório. Compilação com core atual e ensaios físicos em bancada ainda estão marcados como **Não verificado** até o registro de testes pela equipe.

[Voltar ao catálogo](../../README.md)
