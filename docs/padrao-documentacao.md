# Padrão de documentação

## Campos obrigatórios

Todo README de projeto deve apresentar objetivo, estado, materiais, instruções de montagem e uso, testes, limitações, pendências, créditos e fontes. Uma seção pode ser “não aplicável” com justificativa. Uma ficha de catálogo pode listar essas partes como pendentes, sem sugerir que o projeto já está pronto para reprodução.

## Estados independentes

| Documentação | Significado |
| --- | --- |
| Catalogado | Nome, fonte e pendências registrados |
| Em elaboração | Materiais sendo recuperados e organizados |
| Piloto documentado; revisão pendente | Estrutura preenchida como referência, com lacunas identificadas |
| Revisado | Segundo integrante conferiu documentação e links; registrar nome e data |

| Validação técnica | Evidência mínima |
| --- | --- |
| Não verificado | Nenhum teste realizado nesta migração |
| Compilação verificada | Revisão do código, placa, versões, comando/ambiente, data e resultado |
| Testado em hardware | Além da configuração, montagem usada, casos de teste e resultados |
| Não aplicável | Justificativa para uma verificação específica, como compilação sem firmware |

Uma demonstração publicada pelo autor não equivale a teste atual do EletroPET. Manter estados de cada subsistema quando necessário. Ao mudar código ou circuito, reavaliar se a evidência anterior ainda é válida.

## Arquivos

- `firmware/`: fontes executados no microcontrolador.
- `software/`: aplicações auxiliares; separar frontend e backend se existirem.
- `hardware/esquemas/`: editáveis e exportações PNG/PDF/SVG.
- `hardware/pcb/`: fontes da placa e arquivos de fabricação identificados por revisão.
- `hardware/modelos-3d/`: modelos e medidas.
- `imagens/`: fotos com legendas, autoria e finalidade.
- `docs/`: procedimentos extensos e registros de validação.

O README deve apontar para esses arquivos usando links relativos. A pasta de um sketch Arduino deve acompanhar o nome de seu arquivo `.ino` principal. Criar apenas pastas com conteúdo útil.

## Materiais e versões

O CSV usa UTF-8 e as colunas `item,quantidade,unidade,especificacao,observacoes`. Não tratar preços históricos como cotação atual. Anotar ferramentas, placa/core e bibliotecas com versões exatas quando testadas. Preferir dependências rastreáveis a cópias sem origem.

## Traduções

Português é a documentação principal proposta. Inglês é opcional; registrar data/revisão da tradução. Os dois idiomas apontam para os mesmos códigos e esquemas.
