const prompt = require('prompt-sync')()

let entrada = prompt("Qual é a senha ?:")
const senha = "0610"

if(entrada == senha){
    console.log("A senha está CORRETA")
}else{
    console.log("A senha está INCORRETA")
}