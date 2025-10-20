# 🧠 Teste Lógico - Desafios de Programação

Este repositório contém a resolução de 4 desafios de programação que demonstram diferentes conceitos e técnicas de algoritmos e estruturas de dados em JavaScript.

## 📋 Visão Geral

O projeto apresenta soluções para problemas clássicos de programação, cada um explorando diferentes aspectos do desenvolvimento de software:

- **Pergunta 1**: Reordenação de Arrays - Mover elementos "1" para o início
- **Pergunta 2**: Busca em Árvore N-ária - Encontrar caminho até uma palavra
- **Pergunta 3**: Combinação de Soma - Verificar se existem dois números que somam X
- **Pergunta 4**: Completar Intervalo - Preencher números faltantes de 0 até n

## 🚀 Tecnologias Utilizadas

- **JavaScript (Node.js)** - Linguagem principal
- **Estruturas de Dados** - Arrays, Sets, Árvores N-árias
- **Algoritmos** - Busca, Ordenação, Manipulação de Arrays
- **Complexidade** - Análise de tempo e espaço

## 📁 Estrutura do Projeto

```
testelogico/
├── pergunta_1/          # Reordenação de arrays
│   ├── README.md        # Documentação detalhada
│   └── script.js        # Implementação do algoritmo
├── pergunta_2/          # Busca em árvore n-ária
│   ├── README.md        # Documentação detalhada
│   └── script.js        # Implementação da árvore e busca
├── pergunta_3/          # Combinação de soma
│   ├── README.md        # Documentação detalhada
│   └── script.js        # Implementação do algoritmo
├── pergunta_4/          # Completar intervalo numérico
│   ├── README.md        # Documentação detalhada
│   └── script.js        # Implementação do algoritmo
└── README.md            # Este arquivo
```

## 🎯 Objetivos dos Desafios

### Pergunta 1: Reordenação de Arrays
- **Problema**: Mover todos os números "1" para o início do array
- **Conceitos**: Manipulação in-place, preservação de ordem relativa
- **Dificuldade**: ⭐⭐
- **Complexidade**: O(n) tempo, O(n) espaço

### Pergunta 2: Busca em Árvore N-ária
- **Problema**: Encontrar o caminho até uma palavra em uma árvore
- **Conceitos**: Recursão, busca em profundidade (DFS), árvores n-árias
- **Dificuldade**: ⭐⭐⭐
- **Complexidade**: O(n) tempo, O(h) espaço (h = altura da árvore)

### Pergunta 3: Combinação de Soma
- **Problema**: Verificar se existem dois números que somam um valor X
- **Conceitos**: Hash sets, busca otimizada, complementos
- **Dificuldade**: ⭐⭐⭐
- **Complexidade**: O(n) tempo, O(n) espaço

### Pergunta 4: Completar Intervalo
- **Problema**: Preencher números faltantes de 0 até o maior valor
- **Conceitos**: Geração de sequências, manipulação de arrays
- **Dificuldade**: ⭐⭐
- **Complexidade**: O(n) tempo, O(n) espaço

## 🛠️ Como Executar

### Pré-requisitos
- **Node.js**: Versão 12 ou superior
- **Sistema operacional**: Windows, macOS ou Linux

### Verificar instalação do Node.js
```bash
node --version
```
Se não estiver instalado, baixe em: https://nodejs.org/

### Execução Individual
```bash
# Navegar para uma pergunta específica
cd pergunta_1
node script.js

# Ou para qualquer outra pergunta
cd pergunta_2
node script.js
cd pergunta_3
node script.js
cd pergunta_4
node script.js
```

### Execução de Todas as Perguntas
```bash
# Executar todas as perguntas sequencialmente
for dir in pergunta_*; do
    echo "=== Executando $dir ==="
    cd "$dir"
    node script.js
    cd ..
    echo
done
```

### Execução no Navegador (Opcional)
1. Abra o arquivo `script.js` de qualquer pergunta
2. Copie o conteúdo
3. Abra o console do navegador (F12)
4. Cole e execute o código

## 📊 Características das Soluções

- **Cobertura de Testes**: Cada solução inclui casos de teste abrangentes
- **Documentação Detalhada**: README específico para cada pergunta
- **Análise de Complexidade**: Tempo e espaço documentados
- **Código Limpo**: Estrutura clara e comentários explicativos
- **Validação de Resultados**: Verificação automática das soluções

## 🎓 Conceitos Demonstrados

### Algoritmos
- **Busca Linear**: Percorrer arrays sequencialmente
- **Busca em Profundidade (DFS)**: Navegar em árvores recursivamente
- **Hash-based Lookups**: Uso de Sets para busca O(1)
- **Manipulação In-place**: Modificar arrays sem criar cópias

### Estruturas de Dados
- **Arrays**: Manipulação e reordenação
- **Sets**: Busca otimizada de elementos
- **Árvores N-árias**: Estruturas hierárquicas com múltiplos filhos
- **Nós**: Representação de elementos em árvores

### Otimização
- **Complexidade O(n)**: Soluções lineares eficientes
- **Uso de Memória**: Estratégias para minimizar espaço
- **Algoritmos Recursivos**: Soluções elegantes e eficientes
- **Tratamento de Casos Especiais**: Validação robusta

## 🔍 Destaques Técnicos

- **In-place Operations**: Modificações diretas em estruturas existentes
- **Hash-based Lookups**: Uso de Sets para busca O(1)
- **Algoritmos Recursivos**: Implementação de busca em árvores
- **Tratamento de Casos Especiais**: Validação robusta das soluções
- **Documentação Clara**: Explicações detalhadas de cada algoritmo

## 📈 Análise de Performance

Cada solução inclui:
- **Análise de Complexidade**: Tempo e espaço documentados
- **Casos de Teste**: Validação com diferentes entradas
- **Verificação de Resultados**: Confirmação automática das soluções
- **Exemplos Práticos**: Demonstrações com dados reais

## 🎯 Aplicabilidade Profissional

Este projeto demonstra competências essenciais para desenvolvimento de software:

- **Pensamento Algorítmico**: Resolução estruturada de problemas
- **Otimização**: Escolha de soluções eficientes
- **Documentação**: Código bem documentado e explicado
- **Testes**: Validação rigorosa das soluções
- **Estruturas de Dados**: Uso apropriado de diferentes tipos

---

*Desenvolvido como parte de processo seletivo, demonstrando habilidades em algoritmos, estruturas de dados e resolução de problemas em JavaScript.*
