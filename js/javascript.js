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