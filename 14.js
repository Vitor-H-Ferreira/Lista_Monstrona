const prompt = require(`prompt-sync`)()

const fatoração = parseInt(prompt("Digite qual numero quer fatorar: "))
let resultado = 1

for(let contador = fatoração; contador >= 1; contador--){
    console.log (`${resultado*contador}`)
}
