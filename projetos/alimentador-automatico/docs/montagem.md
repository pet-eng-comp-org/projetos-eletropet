# Montagem — Alimentador automático com ATtiny85

Estado: **em elaboração; aguardando inspeção de `RelogioATtiny85.fzz`, `relogio.sch` e `relogio.brd`**. Não utilizar esta página isoladamente como instrução de ligação.

## Referências

- Tutoriais originais: [PT](https://www.instructables.com/Alimentador-Autom%C3%A1tico-Usando-ATtiny85/) e [EN](https://www.instructables.com/Automatic-Pet-Feeder-Using-AtTiny85/).
- Arquivos referenciados: `RelogioATtiny85.fzz`, `relogio.sch`, `relogio.brd`, `RelogioATtiny85_PET.png`, `ATtiny85_Relogio.png` e pasta do [Google Drive](https://drive.google.com/drive/folders/1HeXaicl6ardwZr5LtuaeoTvPOFSTYtZ-?usp=sharing).

## O que está confirmado e o que falta

| Elemento | Evidência disponível | Conferência necessária |
| --- | --- | --- |
| Microcontrolador | ATtiny85 (alimentação ~3 V via CR2032) | Conferir encapsulamento (DIP-8 com soquete) e pino de reset (`PB5`) |
| Display OLED 0,96" | Listado nos tutoriais PT e EN | Confirmar pinos `SDA`/`SCL` no ATtiny85 (`PB0`/`PB2` em USI I2C) em `relogio.sch` |
| 2 botões de ajuste | Listados nos tutoriais PT e EN | Confirmar pinos conectados e se há pull-up externo |
| Relé e motor *vibracall* | Citados no Passo 4 do tutorial EN | Confirmar pino de controle, transistor/driver, diodo de proteção (*flyback*) e fonte da carga |
| Alimentação por CR2032 | Especificada no tutorial EN | Confirmar se a CR2032 alimenta apenas lógica/OLED ou também a bobina do relé/motor |

## Cuidados de segurança elétrica (a conferir antes de montar)

1. **Capacidade de corrente da pilha CR2032:** uma célula CR2032 possui alta resistência interna e corrente contínua recomendada muito baixa (poucos miliampères). Alimentar diretamente uma bobina de relé ou motor *vibracall* a partir de uma única CR2032 pode causar queda brusca de tensão e reset do ATtiny85; verificar em `relogio.sch` se há alimentação auxiliar separada ou supercapacitor/pilhas para o atuador.
2. **Carga indutiva (relé e motor):** qualquer bobina de relé ou motor CC ligada ao circuito exige transistor/driver (os pinos do ATtiny85 não devem acionar bobina diretamente) e diodo de roda-livre (*flyback*, ex.: 1N4148/1N4007) contra picos de tensão reversa.
3. **Pino RESET (`PB5`) e gravação ISP:** evitar soldar o ATtiny85 diretamente na placa sem soquete DIP-8 ou conector ICSP, facilitando regravações sem risco de travar o pino `RESET` por fusíveis incorretos.

## Roteiro para concluir a montagem documentada

1. Recuperar `relogio.sch`, `relogio.brd` e `RelogioATtiny85.fzz` (via sessão autenticada no Instructables ou Google Drive).
2. Exportar o esquemático para `hardware/esquemas/` e preencher a tabela completa de pinos e conexões.
3. Verificar tensão e consumo em bancada antes de montar na placa definitiva.
