let palavra = "casa"; 
let contador = 0;

function contarVogais () {
    for (let i = 0; i <= palavra.length; i++){
        if (palavra[i] === "a"){
            contador++
        } else if (palavra[i] === "e") {
            contador++
        } else if (palavra[i] === "i") {
            contador++
        } else if (palavra[i] === "o") {
            contador++
        }
        else if (palavra[i] === "u") {
            contador++
        }
    }
    return contador
}
console.log("A contagem de vogais da sua palavra for de:", contarVogais());