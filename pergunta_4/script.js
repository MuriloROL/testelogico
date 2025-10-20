function completarIntervalo(array) {
    const maiorValor = Math.max(...array);
    return Array.from({ length: maiorValor + 1 }, (_, index) => index);
}

const arrayOriginal = [9, 2, 3, 1, 4];
console.log("Array original:", arrayOriginal);
console.log("Array completo:", completarIntervalo(arrayOriginal));
