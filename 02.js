const prompt = require('prompt-sync')()

let idade = parseInt(prompt("Qual é a sua idade ?: "))
let resultado = (idade * 365)

console.log(`A sua idade em dias é : ${resultado}`)