// Faz uma contagem crescente ou decrescente,
// utilizando os valores informados pelo usuário
// e respeitando o no digitado.

prompt = require("prompt-sync")();

inicio = parseInt(prompt("Primeiro valor: "));
fim = parseInt(prompt("Último valor: "));
aumento = parseInt(prompt("Aumento: "));

if (inicio < fim) {
  for (i = inicio; i <= fim; i += aumento) {
    console.log("Número: " + i);
  }
} else {
  for (i = inicio; i >= fim; i -= aumento) {
    console.log("Número: " + i);
  }
}

console.log("FIM");