# Software e configuração — Sensor de ré

Este guia mostra como baixar, ajustar (inclusive reativando o buzzer, se desejar) e gravar `Código_SensorPET.ino` no **Arduino Uno**.

## 1. O que você precisa instalar

- **Arduino IDE** (ou Arduino CLI) com suporte à placa **Arduino Uno**.
- **Biblioteca:** `LiquidCrystal.h` (já vem instalada nativamente com a Arduino IDE).

## 2. Como obter o código

1. Baixe [`Código_SensorPET.ino`](https://github.com/BellaGratts/SensorDeRe/blob/main/Código_SensorPET.ino) no repositório [`BellaGratts/SensorDeRe`](https://github.com/BellaGratts/SensorDeRe).
2. Ao salvar no seu computador, coloque em uma pasta com o mesmo nome do arquivo `.ino` (dica: evite acentos no nome da pasta/arquivo se alguma versão da Arduino IDE reclamar, por exemplo `SensorPET/SensorPET.ino`).

## 3. Ajuste recomendado antes de gravar (reativar o buzzer)

No arquivo original do GitHub, a linha `45` que faz o buzzer apitar está comentada:

```cpp
if(cm<100){
  re=cm-100;
  re=re*-25;
  //tone(buz,re,500);
  delay(75);
}
```

Se quiser o alerta sonoro funcionando, **remova o `//`** para ficar assim:

```cpp
tone(buz, re, 500);
```

## 4. Como compilar e gravar

1. Conecte o Arduino Uno na porta USB.
2. Em **Ferramentas → Placa**, selecione **Arduino Uno** e escolha a porta serial.
3. Clique em **Carregar (Upload)**.
4. Após gravar, gire o potenciômetro do LCD até os caracteres `"XX.XXCm"` aparecerem com nitidez na primeira linha.

## 5. Como o código funciona

- A cada ciclo do `loop()`, envia um pulso em `gatilho` (`D9`), mede o tempo de retorno em `echo` (`D8`) com `pulseIn(echo, HIGH)` e converte para centímetros: `cm = tempo / 29.4 / 2`.
- Chama `ligarLED(cm)` para acender o LED correspondente à faixa (`75–100`, `50–74`, `25–49`, `0–24` cm) e apagar os demais.
- Quando `cm < 100`, calcula a frequência `re = (cm - 100) * -25` (tom fica mais agudo quanto menor a distância, chegando a `2500` Hz perto de `0` cm); acima de `100` cm, chama `noTone(buz)`.

## 6. Melhorias fáceis para suas próximas versões

- **Limpar dígitos antigos no LCD:** como o código imprime direto com `lcd.setCursor(5, 0); lcd.print(cm); lcd.print("Cm");`, quando a distância cai de `100.00Cm` para `9.00Cm` pode sobrar um `"m"` antigo à direita. Imprimir `"   "` logo após `"Cm"` resolve o problema sem causar piscamento.
- **Pulso padrão do HC-SR04:** trocar `delay(10)` no pino `gatilho` por `delayMicroseconds(10)` segue o datasheet do HC-SR04 e deixa a leitura mais rápida.
- **Timeout no `pulseIn`:** usar `pulseIn(echo, HIGH, 30000)` evita esperar 1 segundo inteiro caso não haja obstáculo na frente do sensor.
