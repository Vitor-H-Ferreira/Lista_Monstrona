const prompt = require('prompt-sync')()

let salario = parseFloat(prompt("Qual salario deseja colocar: "))
let aumento = (salario * 1.15).toFixed(2)

console.log(`O seu salario com o novo aumento DE 15% é: ${aumento}`)