function classificar() {

    let a = Number(document.getElementById("ladoA").value);
    let b = Number(document.getElementById("ladoB").value);
    let c = Number(document.getElementById("ladoC").value);

    let resultado = document.getElementById("res1");

    if (a <= 0 || b <= 0 || c <= 0) {
        resultado.innerText = "Valores inválidos!";
        return;
    }
    if (a + b > c && a + c > b && b + c > a) {

        if (a === b && b === c) {
            resultado.innerText = "Triângulo Equilátero";
        }
        else if (a === b || a === c || b === c) {
            resultado.innerText = "Triângulo Isósceles";
        }
        else {
            resultado.innerText = "Triângulo Escaleno";
        }

    } else {
        resultado.innerText = "Os valores não formam um triângulo!";
    }
}
function escolherBebida() {
    const opcao = Number(document.getElementById("opcao").value);
    const resultado = document.getElementById("res2");

    switch (opcao) {
        case 1:
            resultado.innerText = "Você escolheu Suco";
            break;

        case 2:
            resultado.innerText = "Você escolheu Refrigerante";
            break;

        case 3:
            resultado.innerText = "Você escolheu Água";

        default:
            resultado.innerText = "Opção inválida!"
    }
}
function verificarLetra() {
    const letra = document.getElementById("letra").value.toLowerCase();
    const resultado = document.getElementById("res3");

    if (letra === "") {
        resultado.innerText = "Digite uma letra!";
        return;
    }

    if (!isNaN(letra)) {
        resultado.innerText = "Digite apenas letras!";
        return;
    }

    switch (letra) {
        case "a":
        case "e":
        case "i":
        case "o":
        case "u":
            resultado.innerText = "Vogal";
            break;

        default:
            resultado.innerText = "Consoante";
    }
}
function calcular() {
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);
    const op = document.getElementById("operacao").value;
    const resultado = document.getElementById("res4");

    if (isNaN(n1) || isNaN(n2)) {
        resultado.innerText = "Digite números válidos!";
        return;
    }

    let res;

    switch (op) {
        case "+":
            res = n1 + n2;
            break;

        case "-":
            res = n1 - n2;
            break;

        case "*":
            res = n1 * n2;
            break;

        case "/":
            if (n2 === 0) {
                resultado.innerText = "Não pode dividir por zero!";
                return;
            }
            res = n1 / n2;
            break;

        default:
            resultado.innerText = "Operação inválida!";
            return;
    }

    resultado.innerText = "Resultado: " + res;
}
// 20 - Conversor de Moedas
function converter() {
    const valor = Number(document.getElementById("valor").value);
    const moeda = Number(document.getElementById("moeda").value);
    const resultado = document.getElementById("res5");

    let convertido;

    switch (moeda) {
        case 1:
            convertido = valor / 5.0; // dólar (aprox)
            resultado.innerText = "Em dólar: $" + convertido.toFixed(2);
            break;

        case 2:
            convertido = valor / 5.5; // euro (aprox)
            resultado.innerText = "Em euro: €" + convertido.toFixed(2);
            break;

        case 3:
            convertido = valor * 50; // peso argentino (aprox)
            resultado.innerText = "Em peso argentino: $" + convertido.toFixed(2);
            break;

        default:
            resultado.innerText = "Opção inválida!";
    }
}

// 21
function contar() {
    const resultado = document.getElementById("res6");
    let texto = "";

    for (let i = 1; i <= 50; i++) {
        texto += i + " ";
    }

    resultado.innerText = texto;
}

// 22
function tabuada() {
    const num = Number(document.getElementById("tabuadaNum").value);
    const resultado = document.getElementById("res7");

    let texto = "";

    for (let i = 1; i <= 10; i++) {
        texto += num + " x " + i + " = " + (num * i) + "\n";
    }

    resultado.innerText = texto;
}

// 23
function somarNumeros() {
    const resultado = document.getElementById("res8");

    let soma = 0;

    for (let i = 1; i <= 5; i++) {
        let num = Number(prompt("Digite o número " + i));
        soma += num;
    }

    resultado.innerText = "Soma: " + soma;
}

// 24
function pares() {
    const resultado = document.getElementById("res9");

    let texto = "";

    for (let i = 1; i <= 100; i++) {
        if (i % 2 === 0) {
            texto += i + " ";
        }
    }

    resultado.innerText = texto;
}

// 25
function fatorial() {
    const num = Number(document.getElementById("fatorialNum").value);
    const resultado = document.getElementById("res10");

    let fat = 1;

    for (let i = num; i >= 1; i--) {
        fat *= i;
    }

    resultado.innerText = "Fatorial: " + fat;
}

// 26
function validarNota() {
    const resultado = document.getElementById("res11");

    let nota;

    do {
        nota = Number(prompt("Digite uma nota entre 0 e 10"));
    } while (nota < 0 || nota > 10);

    resultado.innerText = "Nota válida: " + nota;
}

// 27
function mediaIdades() {
    const resultado = document.getElementById("res12");

    let soma = 0;
    let count = 0;
    let idade;

    do {
        idade = Number(prompt("Digite idade (0 para sair)"));

        if (idade !== 0) {
            soma += idade;
            count++;
        }

    } while (idade !== 0);

    let media = soma / count;

    resultado.innerText = "Média: " + media;
}

// 28
function listarNomes() {
    const resultado = document.getElementById("res13");

    let nomes = ["Ana", "Carlos", "João", "Maria", "Pedro"];

    resultado.innerText = nomes.join(", ");
}

// 29
function maiorNumero() {
    const resultado = document.getElementById("res14");

    let maior = 0;

    for (let i = 0; i < 10; i++) {
        let num = Number(prompt("Digite um número"));

        if (num > maior) {
            maior = num;
        }
    }

    resultado.innerText = "Maior número: " + maior;
}

// 30
function inverter() {
    const resultado = document.getElementById("res15");

    let numeros = [];

    for (let i = 0; i < 5; i++) {
        numeros.push(Number(prompt("Digite um número")));
    }

    numeros.reverse();

    resultado.innerText = numeros.join(", ");
}

// 31
function buscar() {
    const resultado = document.getElementById("res16");

    let nomes = ["Ana", "Carlos", "João", "Maria"];
    let nome = document.getElementById("buscarNome").value;

    if (nomes.includes(nome)) {
        resultado.innerText = "Nome encontrado!";
    } else {
        resultado.innerText = "Nome não encontrado!";
    }
}

// 32
function notas() {
    const resultado = document.getElementById("res17");

    let count = 0;

    for (let i = 0; i < 10; i++) {
        let nota = Number(prompt("Digite uma nota"));

        if (nota >= 7) {
            count++;
        }
    }

    resultado.innerText = "Notas acima da média: " + count;
}

// 33
function logar() {
    const resultado = document.getElementById("res18");

    let usuarios = ["admin", "davi", "user"];
    let login = document.getElementById("login").value;

    if (usuarios.includes(login)) {
        resultado.innerText = "Acesso Liberado";
    } else {
        resultado.innerText = "Acesso Negado";
    }
}

// 34
function vendas() {
    const resultado = document.getElementById("res19");

    let total = 0;

    for (let i = 0; i < 12; i++) {
        let valor = Number(prompt("Venda do mês " + (i + 1)));
        total += valor;
    }

    let media = total / 12;

    resultado.innerText = "Total: " + total + " | Média: " + media;
}

// 35
function carrinho() {
    const resultado = document.getElementById("res20");

    let total = 0;
    let texto = "";

    for (let i = 0; i < 3; i++) {
        let nome = prompt("Nome do produto");
        let preco = Number(prompt("Preço"));

        total += preco;

        texto += nome + " - R$ " + preco + "\n";
    }

    texto += "Total: R$ " + total;

    resultado.innerText = texto;
}