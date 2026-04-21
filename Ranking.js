let nomeusuario = prompt("Digite seu nome de usuario")
let vitorias = parseInt(prompt("Olá " + nomeusuario + ", quantas vitórias você tem?"))
let derrotas = parseInt(prompt("Quantas derrotas você tem?"))

function calcularPontos(vitorias, derrotas){
    let saldo = vitorias - derrotas
    let nivel = ""

    if (vitorias <= 10){
        nivel = "Ferro"
    }
    else if (vitorias <= 20){
        nivel = "Bronze"
    }
    else if (vitorias <= 50){
        nivel = "Prata"
    }
    else if (vitorias <= 80){
        nivel = "Ouro"
    }
    else if (vitorias <= 90){
        nivel = "Diamante"
    }
    else if (vitorias <= 100){
        nivel = "Lendário"
    }
    else {
        nivel = "Imortal"
    }

    return {
        saldo: saldo,
        nivel: nivel
    }
}

let resultado = calcularPontos(vitorias, derrotas)

alert("O Herói tem de saldo de " + resultado.saldo + " está no nível de " + resultado.nivel)