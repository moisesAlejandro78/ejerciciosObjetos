//arreglo pares, impares y primos.
//let random=Math.trunc(Math.random()*50)+1;
//console.log(random);//funciona
let tamVector = 5;

let arrayPares = [];
let arrayImpares = [];
let arrayPrimos = [];
for (let index = 0; index < tamVector; index++) {
    let random = Math.trunc(Math.random() * 50) + 1;
    if (random % 2 === 0) {
        arrayPares[index] = random;
    }
}
for (let index = 0; index < tamVector; index++) {
    let random = Math.trunc(Math.random() * 50) + 1;
    if (random % 2 != 0) {
        arrayImpares[index] = random;
    }
}
for (let index = 0; index < tamVector; index++) {
    let random = Math.trunc(Math.random() * 50) + 2;
    let esPrimo = 0;
    for (let index2 = random; index2 > 0; index2--) {
        if (random % index2 === 0) {
            esPrimo++;
        }
    }
    if (esPrimo === 2) {
        arrayPrimos[index] = random;
    }
}
console.log("Pares");
console.log(arrayPares);
console.log("Impares");
console.log(arrayImpares);
console.log("Primos");
console.log(arrayPrimos);