// primeira
// let a = 20;
// a = 50;
// Não pode executar, pois ela n era variável (troquei o Const por Let)

// segunda
// let a = 10
// {
//     a = 10
// }
// console.log(a)
// Declarei a variável fora do corpo para que o console.log(a) pudesse ser executado


// terceira
// let b =[1, 2, 3]
// b = "teste";
// alterei o const para let

// quarta
// let a;
// {
//     let a_bloco = 5;
// }

// a = 7

// console.log(a)
// Declare a variável no escopo correto antes de atribuir o valor 7.


// let empregada = prompt("Você é Empregada? (s ou n)");
// let mensagem;

// if (empregada.toLowerCase() === "sim") {
//     mensagem = "Você informou que é empregada.";
// } else {
//     mensagem = "Você informou que não é empregada.";
// }

// console.log(mensagem);
// alert(mensagem);

// const result = empregado == "s" ? "usuário empregado" : empregado === "n" "usuário n empregado" : "digite um número válido"
// console.log(result)

let empregada = prompt("Você é empregada? (sim ou não)");
let mensagem = "";

if (empregada.toLowerCase() === "sim") {
    // Pergunta 2
    let salario = prompt("Quanto você recebe por mês?");

    // Pergunta 3
    let empresa = prompt("Você trabalha onde?");

    mensagem =
        "Você é empregada.\n" +
        "Salário: R$ " + salario + "\n" +
        "Local de trabalho: " + empresa;
} else {
    mensagem = "Você informou que não é empregada.";
}

alert(mensagem);
console.log(mensagem);
