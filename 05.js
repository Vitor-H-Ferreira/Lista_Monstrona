const prompt = require('prompt-sync')()

let idade = parseInt(prompt("Qual o ano que você nasceu?: "))
let conta = 2026 - idade

if(conta >= 18 ){
    console.log("verificado, você atingiu a maior idade")
}else{
        console.log("negado, você não atingiu a maior idade")
    }


