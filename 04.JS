const prompt = require('prompt-sync')()

let numero = parseInt(prompt("Qual numero deseja colocar: "))
let conta = numero % 2

if(conta == 0){
    console.log(`o numero ${numero} é par`)
}else{
        console.log(`o numero ${numero} é impar`)
    }
