const prompt = require('prompt-sync')()

let estudante = prompt("Você é um estudante?: ")
let anos = prompt("Você tem mais de 60 anos?: ")

if(estudante == "sim" || anos == "sim"){
    console.log("Você receberá o desconto")
}else{
    console.log("Você não receberá o desconto")
}