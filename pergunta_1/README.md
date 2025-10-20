# Pergunta 1: Reordenação de Arrays

## 📋 Problema

Dado o array `[2, 1, 5, 2, 5, 2, 1, 1, 1, 7, 9, 13, 127, 21]`, reordene-o **no próprio array** para que todos os números "1" fiquem no início, preservando a ordem relativa dos demais elementos.

### Entrada
```javascript
[2, 1, 5, 2, 5, 2, 1, 1, 1, 7, 9, 13, 127, 21]
```

### Saída Esperada
```javascript
[1, 1, 1, 1, 2, 5, 2, 5, 2, 7, 9, 13, 127, 21]
```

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
cd pergunta_1

# Executar o script
node script.js
```

### Saída Esperada
```
Array original: [
    2,  1, 5, 2, 5,  2,
    1,  1, 1, 7, 9, 13,
  127, 21
]
Array reordenado: [
    1,  1, 1, 1, 2,  5,
    2,  5, 2, 7, 9, 13,
  127, 21
]
Quantidade de uns no início: 4
Total de elementos: 14

--- Teste adicional ---
Array de teste original: [
  3, 1, 4, 1, 5,
  9, 2, 6, 1, 3
]
Array de teste reordenado: [
  1, 1, 1, 3, 4,
  5, 9, 2, 6, 3
]
```

### Execução no Navegador (Opcional)
1. Abra o arquivo `script.js` em um editor
2. Copie o conteúdo
3. Abra o console do navegador (F12)
4. Cole e execute o código

## 🧠 Algoritmo Implementado

### Estratégia: Separação e Reordenação

A solução utiliza uma abordagem simples e eficiente que separa os elementos em dois grupos e depois os recombina:

```javascript
function reordenarArrayComUnsNoInicio(arr) {
    // Passo 1: Separar elementos em dois grupos
    const uns = [];        // Todos os elementos com valor 1
    const naoUns = [];     // Todos os outros elementos
    
    // Passo 2: Percorrer array e classificar elementos
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 1) {
            uns.push(arr[i]);
        } else {
            naoUns.push(arr[i]);
        }
    }
    
    // Passo 3: Limpar array original
    arr.length = 0;
    
    // Passo 4: Reconstruir com uns primeiro, depois os demais
    arr.push(...uns, ...naoUns);
    
    return arr;
}
```

### Passos do Algoritmo

1. **Separação**: Percorre o array original e separa os elementos em dois grupos:
   - `uns`: Todos os elementos com valor 1
   - `naoUns`: Todos os outros elementos

2. **Limpeza**: Remove todos os elementos do array original usando `arr.length = 0`

3. **Reconstrução**: Adiciona primeiro todos os "1" e depois os demais elementos

4. **Preservação**: A ordem relativa dos elementos não-"1" é mantida

### Vantagens da Estratégia

- ✅ **Simplicidade**: Fácil de entender e implementar
- ✅ **Eficiência**: Complexidade linear O(n)
- ✅ **Preservação**: Mantém ordem relativa dos elementos
- ✅ **In-place**: Modifica o array original conforme solicitado
- ✅ **Clareza**: Código limpo e legível

## 📊 Análise de Complexidade

### Tempo: O(n)
- Percorre o array uma vez para separar os elementos
- Percorre os arrays auxiliares uma vez para reconstruir
- Total: O(n) + O(n) = O(n)

### Espaço: O(n)
- Usa dois arrays auxiliares temporários
- Tamanho total dos arrays auxiliares = tamanho do array original
- Espaço adicional: O(n)

## 🧪 Casos de Teste

### Teste 1: Array Original
- **Entrada**: `[2, 1, 5, 2, 5, 2, 1, 1, 1, 7, 9, 13, 127, 21]`
- **Saída**: `[1, 1, 1, 1, 2, 5, 2, 5, 2, 7, 9, 13, 127, 21]`
- **Uns no início**: 4

### Teste 2: Array Adicional
- **Entrada**: `[3, 1, 4, 1, 5, 9, 2, 6, 1, 3]`
- **Saída**: `[1, 1, 1, 3, 4, 5, 9, 2, 6, 3]`
- **Uns no início**: 3

### Teste 3: Casos Especiais
- **Array vazio**: `[]` → `[]`
- **Apenas uns**: `[1, 1, 1]` → `[1, 1, 1]`
- **Sem uns**: `[2, 3, 4]` → `[2, 3, 4]`

## 🔍 Validação dos Resultados

O script inclui validação automática:

1. **Contagem de uns**: Verifica quantos "1" estão no início
2. **Preservação de elementos**: Confirma que todos os elementos originais foram mantidos
3. **Ordem relativa**: Garante que a ordem dos elementos não-"1" foi preservada
4. **Modificação in-place**: Confirma que o array original foi modificado

## 💡 Conceitos Demonstrados

- **Manipulação de Arrays**: Uso de métodos como `push()`, `length`, spread operator
- **Algoritmos Lineares**: Solução eficiente com complexidade O(n)
- **Preservação de Ordem**: Manutenção da ordem relativa dos elementos
- **Modificação In-place**: Alteração direta do array original
- **Separação de Responsabilidades**: Divisão clara entre separação e reconstrução

## 🎯 Aplicações Práticas

Este tipo de algoritmo é útil em situações como:

- **Filtros de Interface**: Mover itens importantes para o topo de uma lista
- **Processamento de Dados**: Reorganizar dados por prioridade
- **Algoritmos de Ordenação**: Preparação de dados para ordenação específica
- **Sistemas de Cache**: Mover itens frequentemente acessados para o início