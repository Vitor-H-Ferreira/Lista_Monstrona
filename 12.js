const prompt = require(`prompt-sync`)()

let numero = parseFloat(prompt("Até qual numero deseja saber os pares entre 0 e ele ?:"))


for( let contador = 0; contador <= numero; contador++){
    if(contador % 2 == 0){
        console.log(`${contador}`)
    }
}