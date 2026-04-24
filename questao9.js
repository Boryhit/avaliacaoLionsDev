let palavra = "amor";
let inverter = [];

function palindrome () {
    for (let i = palavra.length - 1; i >= 0; i--){
        inverter.push(palavra[i])
    }
    inverter.join("")
    if (palavra === inverter.join("").split()) {
        console.log("Sua palavra é um palindrome");
    } else {
        console.log("Sua palavra não é um palindrome")
    }
}
palindrome()