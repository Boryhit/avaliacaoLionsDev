let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function numeroPar() {
    let par = [];
    for (let i = 0; i < numeros.length; i++) {
        numeros[i];
        if ((numeros[i]) % 2 === 0){
            par.push(numeros[i]);
        }
    }
    console.log("Esses é a contagem de números pares: ", par.length);
};
numeroPar();