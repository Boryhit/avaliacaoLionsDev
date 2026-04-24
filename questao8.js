let palavra = "casa";

function frequencia (string) {
    let contagem = {};

    for (const num of string){
        contagem[num] = (contagem[num] || 0) + 1;
    }
    return contagem
};

console.log(frequencia(palavra))