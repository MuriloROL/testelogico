# Pergunta 3: Combinação de Soma

## 📋 Problema

Para o array `[1, 15, 2, 7, 2, 5, 7, 1, 4]`, criar uma função que receba um valor X e retorne `true` ou `false` caso exista uma combinação de **dois números** cuja soma seja X.

### Entrada
```javascript
const array = [1, 15, 2, 7, 2, 5, 7, 1, 4];
const x = 8; // Valor a ser procurado
```

### Saída Esperada
```javascript
true // Se existir combinação
false // Se não existir combinação
```

### Exemplos de Combinações
- **X = 3**: `1 + 2 = 3` ✅
- **X = 8**: `1 + 7 = 8` ✅
- **X = 16**: `1 + 15 = 16` ✅
- **X = 6**: Nenhuma combinação ❌

## 🚀 Como Executar

### Pré-requisitos
- **Node.js**: Versão 12 ou superior
- **Sistema operacional**: Windows, macOS ou Linux

### Verificar instalação do Node.js
```bash
node --version
```
Se não estiver instalado, baixe em: https://nodejs.org/

### Execução
```bash
# Navegar para o diretório
cd pergunta_3

# Executar o script
node script.js
```

### Saída Esperada
```
=== Teste da Função de Combinação de Soma ===
Array: [1, 15, 2, 7, 2, 5, 7, 1, 4]

X = 3: SIM (existe combinação)
X = 5: SIM (existe combinação)
X = 6: NÃO (existe combinação)
X = 8: SIM (existe combinação)
X = 9: SIM (existe combinação)
X = 11: SIM (existe combinação)
X = 12: SIM (existe combinação)
X = 14: SIM (existe combinação)
X = 16: SIM (existe combinação)
X = 17: SIM (existe combinação)
X = 19: SIM (existe combinação)
X = 20: SIM (existe combinação)
X = 22: SIM (existe combinação)
```

### Execução no Navegador (Opcional)
1. Abra o arquivo `script.js` em um editor
2. Copie o conteúdo
3. Abra o console do navegador (F12)
4. Cole e execute o código

## 🧠 Algoritmo Implementado

### Estratégia: Hash Set (Recomendada)

A solução utiliza um **Set** para armazenar números já visitados e verificar se o complemento necessário já foi visto:

```javascript
function temCombinacaoSoma(array, x) {
    const numerosVistos = new Set();
    
    for (let i = 0; i < array.length; i++) {
        const numeroAtual = array[i];
        const complemento = x - numeroAtual;
        
        if (numerosVistos.has(complemento)) {
            return true;  // Encontrou a combinação!
        }
        
        numerosVistos.add(numeroAtual);
    }
    
    return false;  // Não encontrou combinação
}
```

### Passos do Algoritmo

1. **Inicialização**: Cria um Set vazio para armazenar números visitados
2. **Iteração**: Percorre o array uma única vez
3. **Cálculo do Complemento**: Para cada número, calcula `X - número_atual`
4. **Verificação**: Verifica se o complemento já foi visto anteriormente
5. **Retorno**: Se encontrou o complemento, retorna `true`; senão, continua
6. **Armazenamento**: Adiciona o número atual ao Set para futuras verificações

### Exemplo de Execução

Para `array = [1, 15, 2, 7]` e `X = 8`:

| Iteração | Número Atual | Complemento | Set | Encontrou? |
|----------|--------------|-------------|-----|------------|
| 1        | 1            | 8 - 1 = 7   | {}  | Não        |
| 2        | 15           | 8 - 15 = -7 | {1} | Não        |
| 3        | 2            | 8 - 2 = 6   | {1, 15} | Não        |
| 4        | 7            | 8 - 7 = 1   | {1, 15, 2} | **Sim!**   |

**Resultado**: `true` (1 + 7 = 8)

### Vantagens da Estratégia

- ✅ **Eficiência**: Complexidade O(n) - percorre o array apenas uma vez
- ✅ **Simplicidade**: Código limpo e fácil de entender
- ✅ **Não Modifica**: Não altera o array original
- ✅ **Busca Rápida**: Set oferece busca O(1)
- ✅ **Memória Otimizada**: Usa apenas O(n) de espaço adicional

## 📊 Análise de Complexidade

### Tempo: O(n)
- **Pior caso**: O(n) onde n é o tamanho do array
- **Melhor caso**: O(1) se a combinação estiver no início
- **Caso médio**: O(n/2) para arrays aleatórios

### Espaço: O(n)
- **Set de números**: O(n) no pior caso
- **Variáveis auxiliares**: O(1)
- **Total**: O(n)

### Comparação com Outras Abordagens

| Abordagem | Tempo | Espaço | Vantagens |
|-----------|-------|--------|-----------|
| **Hash Set** | O(n) | O(n) | Mais rápida, não modifica array |
| **Dois Ponteiros** | O(n log n) | O(n) | Menos memória, mas precisa ordenar |
| **Força Bruta** | O(n²) | O(1) | Simples, mas ineficiente |

## 🧪 Casos de Teste

### Teste 1: Combinações Válidas
- **X = 3**: `1 + 2 = 3` ✅
- **X = 8**: `1 + 7 = 8` ✅
- **X = 16**: `1 + 15 = 16` ✅
- **X = 20**: `15 + 5 = 20` ✅
- **X = 22**: `15 + 7 = 22` ✅

### Teste 2: Combinações Inválidas
- **X = 6**: Nenhuma combinação ❌
- **X = 100**: Nenhuma combinação ❌
- **X = 0**: Nenhuma combinação ❌

### Teste 3: Casos Especiais
- **Array vazio**: `[]` → `false`
- **Array com um elemento**: `[5]` → `false`
- **Array com elementos iguais**: `[2, 2, 2]`, X = 4 → `true`

## 🔍 Validação dos Resultados

O script inclui validação automática:

1. **Teste com Múltiplos Valores**: Verifica 13 valores diferentes
2. **Verificação de Combinações**: Confirma se as combinações estão corretas
3. **Casos Negativos**: Testa valores que não têm combinação
4. **Formato de Saída**: Exibe resultados de forma clara

## 💡 Conceitos Demonstrados

### Estruturas de Dados
- **Sets**: Armazenamento eficiente de elementos únicos
- **Arrays**: Manipulação de coleções de dados
- **Hash Tables**: Busca rápida de elementos

### Algoritmos
- **Busca Linear**: Percorrer array sequencialmente
- **Hash-based Lookup**: Busca O(1) usando Sets
- **Complemento**: Cálculo matemático para encontrar pares

### Técnicas de Programação
- **Early Return**: Retorno antecipado quando encontra solução
- **Caching**: Armazenamento de valores para consulta futura
- **Iteração Simples**: Loop eficiente sem aninhamento

## 🎯 Aplicações Práticas

Este tipo de algoritmo é útil em situações como:

- **Sistemas de Pagamento**: Verificar se existem duas moedas que somam um valor
- **Jogos**: Encontrar combinações de cartas ou peças
- **Análise de Dados**: Identificar pares que satisfazem uma condição
- **Sistemas de Recomendação**: Encontrar itens complementares
- **Problemas de Otimização**: Resolver problemas de empacotamento

## 🔧 Extensões Possíveis

### Melhorias Futuras
- **Múltiplas Combinações**: Retornar todas as combinações possíveis
- **Três Números**: Estender para combinações de três elementos
- **Números Negativos**: Suporte para arrays com valores negativos
- **Duplicatas**: Contar quantas vezes cada combinação aparece
- **Indices**: Retornar os índices dos elementos que formam a combinação

### Otimizações
- **Early Exit**: Parar assim que encontrar a primeira combinação
- **Sorting**: Ordenar array para otimizar busca em alguns casos
- **Two Pointers**: Implementar abordagem de dois ponteiros
- **Binary Search**: Usar busca binária para arrays ordenados

## 🚀 Exemplo de Uso Programático

```javascript
// Importar a função (se usando módulos)
const { temCombinacaoSoma } = require('./script.js');

// Usar a função
const array = [1, 15, 2, 7, 2, 5, 7, 1, 4];
const valores = [3, 8, 16, 6];

valores.forEach(x => {
    const resultado = temCombinacaoSoma(array, x);
    console.log(`X = ${x}: ${resultado ? 'SIM' : 'NÃO'}`);
});
```