function reordenarArrayComUnsNoInicio(arr) {
    const uns = [];
    const naoUns = [];
    
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 1) {
            uns.push(arr[i]);
        } else {
            naoUns.push(arr[i]);
        }
    }
    
    arr.length = 0;
    arr.push(...uns, ...naoUns);
    
    return arr;
}

const arrayOriginal = [2, 1, 5, 2, 5, 2, 1, 1, 1, 7, 9, 13, 127, 21];

console.log("Array original:", arrayOriginal);

reordenarArrayComUnsNoInicio(arrayOriginal);

console.log("Array reordenado:", arrayOriginal);

let contadorUns = 0;
for (let i = 0; i < arrayOriginal.length; i++) {
    if (arrayOriginal[i] === 1) {
        contadorUns++;
    } else {
        break;
    }
}

console.log(`Quantidade de uns no início: ${contadorUns}`);
console.log(`Total de elementos: ${arrayOriginal.length}`);

console.log("\n--- Teste adicional ---");
const arrayTeste = [3, 1, 4, 1, 5, 9, 2, 6, 1, 3];
console.log("Array de teste original:", arrayTeste);
reordenarArrayComUnsNoInicio(arrayTeste);
console.log("Array de teste reordenado:", arrayTeste);
