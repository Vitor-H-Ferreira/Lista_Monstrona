const prompt = require(`prompt-sync`)()

const quantidade = parseInt(prompt("Quantas notas você quer inserir? "))

let soma = 0


for (let contador = 1; contador <= quantidade; contador++) {
    const nota = parseFloat(prompt(`Digite a nota ${contador}: `))
    soma = soma + nota
}

const media = soma / quantidade
console.log(`A média é ${media}`)