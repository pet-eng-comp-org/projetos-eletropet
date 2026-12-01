# Licenças e reutilização

Ainda não foi escolhida uma licença global para esta documentação nova. A comissão deverá registrar essa decisão antes de apresentá-la como material licenciado para reutilização.

Para materiais importados, registrar origem, titular quando identificado, licença e evidência de aplicação. Preservar avisos originais. Não aplicar uma licença nova a código, imagens ou bibliotecas de terceiros sem base para isso.

## Auditoria de licenças observada em 01/12/2026

A consulta direta às 15 publicações do Instructables e aos 7 repositórios GitHub acessíveis identificou divergências importantes que impedem a importação automática de códigos, anexos e fotos sem deliberação da comissão:

| Conjunto / Projeto | Declaração no texto do tutorial | Metadado na plataforma Instructables | Repositório GitHub externo | Ação necessária antes de importar |
| --- | --- | --- | --- | --- |
| `arcade`, `genius-arduino`, `sensor-de-re`, `matador-de-mosquitos`, `contador-de-pessoas` (PT/EN), `semaforo-pet`, `display-led` (PT/EN), `tranca-biometrica-rfid` (PT/EN) | CC BY 4.0 | `by-nc-sa` (CC BY-NC-SA 4.0) | Sem arquivo `LICENSE` (`package.json` do contador indica `ISC`) | Confirmar licença pretendida pelo PET EngComp e pelos autores |
| `detector-de-gas` (PT/EN) | CC BY 4.0 | `pd` (Domínio Público / CC0) | Sem arquivo `LICENSE` (inclui modelos 3D CAD de terceiros) | Confirmar licença dos fontes e auditar modelos 3D em `GASKicad/` |
| `alimentador-automatico` (PT) | CC BY 4.0 | `c` (*All Rights Reserved*) | Repositório em HTTP 404 | Confirmar autoria e licença; **não copiar** enquanto marcado como `All Rights Reserved` |
| `alimentador-automatico` (EN) | CC BY 4.0 | `pd` (Domínio Público / CC0) | Repositório em HTTP 404 | Alinhar metadado entre versão PT e EN |

Além disso:
- Bibliotecas `.zip` redistribuídas em repositórios originais (`Display_LED_matriz` e `PET_Tranca_EngComp`) e imagens comerciais de lojas encontradas nos tutoriais pertencem a terceiros e **não foram incorporadas**.
- No projeto `arcade`, não devem ser hospedadas nem distribuídas ROMs de jogos protegidas por direitos autorais.

| Material | Situação nesta entrega | Ação futura |
| --- | --- | --- |
| Documentação nova e modelos | Produzidos para revisão do EletroPET | Definir licença e responsáveis |
| Textos dos 15 tutoriais | Referenciados e resumidos; não copiados integralmente | Preservar atribuição e indicação de adaptações |
| Códigos-fonte dos 7 repositórios acessíveis | Lidos e analisados; não incorporados | Conferir licenças e higienizar credenciais/dados pessoais antes de incorporar |
| Arquivos CAD, Fritzing e fotos | Apenas inventariados | Conferir licença e autoria por arquivo |

Quando uma licença for confirmada, adicionar seu texto e atualizar o `CREDITOS.md` do projeto com o escopo exato. Não usar um único arquivo `LICENSE` na raiz para sugerir que todos os materiais têm a mesma licença.
