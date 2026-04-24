let numeros = [27, 10, 3, 0, 20, 5, 6, 3];
let par = [];

function somaPares () {
    for (let i = 0; i < numeros.length; i++) {
        numeros[i];
        if ((numeros[i]) % 2 == 0){
            par.push(numeros[i]);
        }
    };
    
    let somaPar = 0;
    par.forEach(element =>{
        somaPar += element
    })
    console.log("Essa é a soma dos Números pares:", somaPar);
}
somaPares()