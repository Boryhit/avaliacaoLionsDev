let numeros = [10, 12, 4, 5, 16, 15, 4, 10, 18];

function frequencia (lista) {
    let contagem = {};

    for (const num of lista){
        contagem[num] = (contagem[num] || 0) + 1;
    }
    return contagem
};

console.log(frequencia(numeros))