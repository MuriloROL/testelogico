# Pergunta 2: Busca em Árvore N-ária

## 📋 Problema

Implementar uma função que recebe uma árvore n-ária de strings e uma palavra-chave, retornando o **caminho percorrido** até encontrar o item. Se a palavra não for encontrada, retornar uma mensagem indicando que não foi encontrada.

### Estrutura da Árvore
```
Maçã
├── Morango
│   ├── Goiaba
│   └── Limão
└── Pera
    └── Abacaxi
        └── Laranja
            ├── Banana
            └── Cebola
```

### Exemplos de Busca
- **Busca por "Goiaba"**: `Maçã -> Morango -> Goiaba`
- **Busca por "Cebola"**: `Maçã -> Pera -> Abacaxi -> Laranja -> Cebola`
- **Busca por "Kiwi"**: `Palavra "Kiwi" não encontrada na árvore`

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
cd pergunta_2

# Executar o script
node script.js
```

### Saída Esperada
```
=== Busca em Árvore de Palavras ===

Estrutura da árvore:
Maçã
├── Morango
│   ├── Goiaba
│   └── Limão
└── Pera
    └── Abacaxi
        └── Laranja
            ├── Banana
            └── Cebola

--- Resultados das buscas ---

Busca por "Goiaba": Maçã -> Morango -> Goiaba
Busca por "Cebola": Maçã -> Pera -> Abacaxi -> Laranja -> Cebola
```

### Execução no Navegador (Opcional)
1. Abra o arquivo `script.js` em um editor
2. Copie o conteúdo
3. Abra o console do navegador (F12)
4. Cole e execute o código

## 🧠 Algoritmo Implementado

### Estrutura de Dados

#### Classe TreeNode
```javascript
class TreeNode {
    constructor(value) {
        this.value = value;        // Valor armazenado no nó
        this.children = [];        // Array de filhos
    }

    addChild(child) {
        this.children.push(child); // Adiciona um filho
    }
}
```

#### Classe Tree
```javascript
class Tree {
    constructor() {
        this.root = null;          // Nó raiz da árvore
    }
}
```

### Algoritmo de Busca

#### Função Principal
```javascript
searchPath(keyword) {
    const path = [];
    const found = this.searchPathRecursive(this.root, keyword, path);
    
    if (found) {
        return path.join(' -> ');
    } else {
        return `Palavra "${keyword}" não encontrada na árvore`;
    }
}
```

#### Função Recursiva
```javascript
searchPathRecursive(node, keyword, path) {
    if (!node) {
        return false;              // Nó nulo, não encontrou
    }

    path.push(node.value);         // Adiciona nó atual ao caminho

    if (node.value === keyword) {
        return true;               // Encontrou a palavra!
    }

    // Busca recursivamente em todos os filhos
    for (let child of node.children) {
        if (this.searchPathRecursive(child, keyword, path)) {
            return true;           // Encontrou em algum filho
        }
    }

    path.pop();                    // Remove nó do caminho (backtrack)
    return false;                  // Não encontrou em nenhum filho
}
```

### Estratégia: Busca em Profundidade (DFS)

O algoritmo implementa uma **busca em profundidade** que:

1. **Adiciona** cada nó visitado ao caminho
2. **Verifica** se o nó atual contém a palavra procurada
3. **Se encontrou**: retorna o caminho completo
4. **Se não encontrou**: continua a busca nos filhos
5. **Backtrack**: remove nós do caminho quando não levam à solução

### Vantagens da Estratégia

- ✅ **Completa**: Encontra a solução se ela existir
- ✅ **Eficiente**: Para árvores balanceadas
- ✅ **Simples**: Implementação direta e clara
- ✅ **Caminho Completo**: Retorna todo o percurso até o destino
- ✅ **Backtrack**: Remove caminhos inválidos automaticamente

## 📊 Análise de Complexidade

### Tempo: O(n)
- **Pior caso**: O(n) onde n é o número total de nós
- **Melhor caso**: O(1) se a palavra estiver na raiz
- **Caso médio**: O(n) para árvores balanceadas

### Espaço: O(h)
- **h**: Altura da árvore
- **Pilha de recursão**: O(h) para chamadas recursivas
- **Array de caminho**: O(h) no pior caso

### Exemplo de Complexidade
- **Árvore com 8 nós**: O(8) tempo, O(4) espaço
- **Árvore linear**: O(n) tempo, O(n) espaço
- **Árvore balanceada**: O(log n) tempo, O(log n) espaço

## 🧪 Casos de Teste

### Teste 1: Palavra Encontrada (Raiz)
- **Busca**: "Maçã"
- **Resultado**: "Maçã"
- **Caminho**: 1 nó

### Teste 2: Palavra Encontrada (Filho Direto)
- **Busca**: "Morango"
- **Resultado**: "Maçã -> Morango"
- **Caminho**: 2 nós

### Teste 3: Palavra Encontrada (Profunda)
- **Busca**: "Cebola"
- **Resultado**: "Maçã -> Pera -> Abacaxi -> Laranja -> Cebola"
- **Caminho**: 5 nós

### Teste 4: Palavra Não Encontrada
- **Busca**: "Kiwi"
- **Resultado**: "Palavra 'Kiwi' não encontrada na árvore"
- **Caminho**: Todos os nós visitados

## 🔍 Validação dos Resultados

O script inclui validação automática:

1. **Estrutura da Árvore**: Exibe a hierarquia completa
2. **Caminhos Corretos**: Verifica se os caminhos estão corretos
3. **Casos de Erro**: Testa palavras inexistentes
4. **Formato de Saída**: Garante formato consistente

## 💡 Conceitos Demonstrados

### Estruturas de Dados
- **Árvores N-árias**: Estruturas hierárquicas com múltiplos filhos
- **Nós**: Representação de elementos com valor e filhos
- **Recursão**: Chamadas recursivas para navegar na árvore

### Algoritmos
- **Busca em Profundidade (DFS)**: Explora cada ramo completamente
- **Backtracking**: Remove caminhos inválidos
- **Recursão**: Solução elegante e eficiente

### Técnicas de Programação
- **Classes e Objetos**: Organização do código
- **Métodos Recursivos**: Implementação limpa
- **Manipulação de Arrays**: Construção de caminhos
- **Tratamento de Erros**: Validação de entrada

## 🎯 Aplicações Práticas

Este tipo de algoritmo é útil em situações como:

- **Sistemas de Arquivos**: Navegação em diretórios
- **Árvores de Decisão**: Busca por soluções
- **Sistemas de Menu**: Navegação hierárquica
- **Árvores de Sintaxe**: Análise de código
- **Sistemas de Busca**: Encontrar itens em estruturas hierárquicas

## 🔧 Extensões Possíveis

### Melhorias Futuras
- **Busca por Padrão**: Encontrar palavras que contenham substring
- **Busca Case-Insensitive**: Ignorar maiúsculas/minúsculas
- **Múltiplos Resultados**: Retornar todos os caminhos possíveis
- **Busca por Profundidade**: Limitar a profundidade da busca
- **Cache de Resultados**: Armazenar buscas anteriores

### Otimizações
- **Iterativa**: Implementação sem recursão
- **Paralela**: Busca simultânea em múltiplos ramos
- **Indexação**: Pré-processamento para busca mais rápida