function temCombinacaoSoma(array, x) {
    const numerosVistos = new Set();
    
    for (let i = 0; i < array.length; i++) {
        const numeroAtual = array[i];
        const complemento = x - numeroAtual;
        
        if (numerosVistos.has(complemento)) {
            return true;
        }
        
        numerosVistos.add(numeroAtual);
    }
    
    return false;
}


const array = [1, 15, 2, 7, 2, 5, 7, 1, 4];
console.log("=== Teste da Função de Combinação de Soma ===");
console.log(`Array: [${array.join(', ')}]`);
console.log();

const valoresTeste = [3, 5, 6, 8, 9, 11, 12, 14, 16, 17, 19, 20, 22];

valoresTeste.forEach(x => {
    const resultado = temCombinacaoSoma(array, x);
    console.log(`X = ${x}: ${resultado ? 'SIM' : 'NÃO'} (existe combinação)`);
});


