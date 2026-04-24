let palavra = "casa";
let inverter = [];

function inverterPalavra () {
    for (let i = palavra.length - 1; i >= 0; i--){
    inverter.push(palavra[i])
}
console.log("Sua palavra inversa é: ", inverter.join(""))
}
inverterPalavra()