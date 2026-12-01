# Software — SemáforoPet

## Fonte consultada

- [`Semaforo.ino`](https://github.com/aandrelouis/SemaforoPet/blob/main/Semaforo.ino) em [`aandrelouis/SemaforoPet`](https://github.com/aandrelouis/SemaforoPet) (commit `9b843723f1cc45f222d1c4e8d9439a498a6b286f`, blob SHA `63a2df6b37031c20d4b656c8b26088a47f701bbb`).

O arquivo não foi importado para `firmware/` nesta etapa.

## Dependências

Nenhuma biblioteca externa é utilizada; o sketch usa apenas as funções padrão do core Arduino AVR (`pinMode`, `digitalWrite`, `digitalRead`, `delay`).

## Lógica identificada no sketch

- **Variáveis:** `verde = 11`, `amarelo = 12`, `vermelho = 13`, `modo = 0`.
- **Configuração (`setup()`):** define `11`, `12` e `13` como `OUTPUT` e `4` como `INPUT`. (Nota: o texto do tutorial inverte `INPUT`/`OUTPUT` na explicação, mas o código está correto.)
- **Ciclo (`loop()`):** enquanto `digitalRead(4) == HIGH || modo == 1`:
  1. Verde `HIGH` (`4000` ms)
  2. Amarelo `HIGH` (`1000` ms)
  3. Vermelho `HIGH` (`3000` ms)
  4. Define `modo = 1`, mantendo o ciclo automático até o reset.

## Roteiro de preparação — ainda não executado

1. Definir licença e política de manutenção em relação a `aandrelouis/SemaforoPet`.
2. Instalar Arduino IDE/CLI, selecionar placa `Arduino Uno` (`arduino:avr:uno`) e registrar versões.
3. Compilar `Semaforo.ino`, gravar na placa e executar [testes](testes.md).
