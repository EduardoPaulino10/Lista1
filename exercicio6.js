// Faz uma contagem regressiva de 30 até 1.
// Os números divisíveis por 4 são mostrados entre colchetes.

for (i = 30; i >= 1; i--) {
  if (i % 4 == 0) {
    console.log("Número: [" + i + "]");
  } else {
    console.log("Número: " + i);
  }
}