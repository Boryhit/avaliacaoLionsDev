let lista = [5, 8, 4, 8, 10, 9];

function maiorValor() {
    let numeroMaior = 0;
    for (let i = 0; i < lista.length; i++){
        if(lista[i] >= numeroMaior){
            numeroMaior = lista[i]
        };
    };
    console.log("O maior valor é:", numeroMaior);

};
maiorValor();