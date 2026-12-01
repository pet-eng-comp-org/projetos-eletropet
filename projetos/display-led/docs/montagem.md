# Montagem — Display LED

Estado: **aguardando conferência do esquema original**. Não utilizar esta página isoladamente como mapa de ligação.

## Referências

O [tutorial original](https://www.instructables.com/Display-LED-Matriz-8x32-Com-NodeMCU/) referencia o esquema Fritzing `displayPET.fzz`, a placa `DisplayPET.brd` e o pacote `DisplayPET_Eagle_Kicad_3D.tar.gz`. Esses arquivos ainda não foram importados ou inspecionados nesta etapa.

## O que está confirmado e o que falta

| Elemento | Evidência disponível | Conferência necessária |
| --- | --- | --- |
| Seleção do display | Sketch declara `csPin = D8` | Comparar com a conexão CS no esquema |
| Quantidade de módulos | Sketch declara quatro módulos | Conferir orientação e encadeamento físicos |
| Dados e clock | Biblioteca de controle referenciada | Obter pinagem do esquema e implementação da biblioteca |
| Alimentação e terra | Não definidos nesta documentação | Conferir requisitos das placas, fonte e conexões |
| Chave | Listada no tutorial | Conferir ligação e função no circuito |

## Roteiro para concluir a montagem documentada

1. Abrir o arquivo Fritzing e exportar uma imagem legível para `hardware/esquemas/`.
2. Registrar uma tabela completa de conexões, distinguindo nomes impressos na placa de números GPIO.
3. Completar alimentação, conectores e materiais de montagem no CSV.
4. Montar e conferir a continuidade com o circuito desenergizado.
5. Realizar a primeira energização e registrar resultado no documento de testes.
6. Fotografar a montagem real, registrando autoria e revisão.

As pastas de hardware e imagens devem ser criadas quando os arquivos forem incorporados. Nenhuma pinagem de dados/clock foi presumida.
