const prompt = require('prompt-sync')()

let nota = parseFloat(prompt("qual a sua nota?:"))
let frequncia = parseInt(prompt("qual a sua frequencia?:"))

if(nota >= 7 && frequncia >= 75){
    console.log("Você foi APROVADO")
}else{
    console.log("Você foi REPROVADO")
}