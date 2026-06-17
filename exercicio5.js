// Faz uma contagem de 1 até o número informado pelo usuário.

prompt = require("prompt-sync")();

num = parseInt(prompt("Digite um número: "));

for (i = 1; i <= num; i++) {
  console.log("Número: " + i);
}

console.log("FIM");