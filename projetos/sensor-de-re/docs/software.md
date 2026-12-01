# Software e configuração — Sensor de ré

Este guia mostra como abrir, ajustar (inclusive reativando o buzzer, se desejar) e gravar o firmware local [SensorPET.ino](../firmware/SensorPET/SensorPET.ino) no **Arduino Uno**.

## 1. O que você precisa instalar

- **Arduino IDE** (ou Arduino CLI) com suporte à placa **Arduino Uno**.
- **Biblioteca:** `LiquidCrystal.h` (já vem instalada nativamente com a Arduino IDE).

## 2. Como abrir o código

O código já está consolidado neste repositório:

1. Clone o repositório oficial do EletroPET:
   ```bash
   git clone https://github.com/pet-eng-comp-org/projetos-eletropet.git
   ```
2. Abra o arquivo [firmware/SensorPET/SensorPET.ino](../firmware/SensorPET/SensorPET.ino) diretamente na Arduino IDE.

## 3. Ajuste recomendado antes de gravar (reativar o buzzer)

No arquivo consolidado, preservamos o comportamento original em que a linha `45` do buzzer está comentada:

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
