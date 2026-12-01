void nomeDoUsuario(int ID) {
  digitalWrite(pinoLedVerde, HIGH);
  Serial.print(F("ID encontrado #"));
  Serial.println(ID);

  oled.clear();
  oled.println("");
  oled.set2X();

  // Substitua pelos IDs cadastrados no sensor biométrico e nomes de exibição locais
  if (ID == 0 || ID == 1) {
    Serial.println(F("Usuario 1"));
    oled.println("Usuario 1");
  }
  else if (ID == 2 || ID == 3) {
    Serial.println(F("Usuario 2"));
    oled.println("Usuario 2");
  }
  else if (ID == 4 || ID == 5) {
    Serial.println(F("Usuario 3"));
    oled.println("Usuario 3");
  }
  else {
    Serial.println(F("Autorizado"));
    oled.println("Autorizado");
  }

  digitalWrite(trancaRele, HIGH);
  delay(250);
  digitalWrite(trancaRele, LOW);
  delay(750);
  oled.clear();
  oled.println("");
  oled.println("Bem vindo!");
  delay(1000);
  oled.clear();
  digitalWrite(pinoLedVerde, LOW);
}
