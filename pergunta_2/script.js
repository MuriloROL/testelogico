class TreeNode {
    constructor(value) {
        this.value = value;
        this.children = [];
    }

    addChild(child) {
        this.children.push(child);
    }
}

class Tree {
    constructor() {
        this.root = null;
    }

    createSpecificTree() {
        const maça = new TreeNode('Maçã');
        const morango = new TreeNode('Morango');
        const pera = new TreeNode('Pera');
        const goiaba = new TreeNode('Goiaba');
        const limao = new TreeNode('Limão');
        const abacaxi = new TreeNode('Abacaxi');
        const laranja = new TreeNode('Laranja');
        const banana = new TreeNode('Banana');
        const cebola = new TreeNode('Cebola');

        maça.addChild(morango);
        maça.addChild(pera);
        
        morango.addChild(goiaba);
        morango.addChild(limao);
        
        pera.addChild(abacaxi);
        
        abacaxi.addChild(laranja);
        
        laranja.addChild(banana);
        laranja.addChild(cebola);

        this.root = maça;
        return this.root;
    }

    searchPath(keyword) {
        const path = [];
        const found = this.searchPathRecursive(this.root, keyword, path);
        
        if (found) {
            return path.join(' -> ');
        } else {
            return `Palavra "${keyword}" não encontrada na árvore`;
        }
    }

    searchPathRecursive(node, keyword, path) {
        if (!node) {
            return false;
        }

        path.push(node.value);

        if (node.value === keyword) {
            return true;
        }

        for (let child of node.children) {
            if (this.searchPathRecursive(child, keyword, path)) {
                return true;
            }
        }

        path.pop();
        return false;
    }

    displayTree() {
        const result = [];
        this.preOrderTraversal(this.root, result);
        return result;
    }

    preOrderTraversal(node, result) {
        if (node) {
            result.push(node.value);
            for (let child of node.children) {
                this.preOrderTraversal(child, result);
            }
        }
    }
}

function demonstrarBuscaArvore() {
    console.log('=== Busca em Árvore de Palavras ===\n');

    const arvore = new Tree();
    arvore.createSpecificTree();
    
    console.log('Estrutura da árvore:');
    console.log('Maçã');
    console.log('├── Morango');
    console.log('│   ├── Goiaba');
    console.log('│   └── Limão');
    console.log('└── Pera');
    console.log('    └── Abacaxi');
    console.log('        └── Laranja');
    console.log('            ├── Banana');
    console.log('            └── Cebola');
    
    console.log('\n--- Resultados das buscas ---\n');

    const goiaba = arvore.searchPath('Goiaba');
    console.log(`Busca por "Goiaba": ${goiaba}`);
    
    const cebola = arvore.searchPath('Cebola');
    console.log(`Busca por "Cebola": ${cebola}`);
}

if (require.main === module) {
    demonstrarBuscaArvore();
}

module.exports = {
    TreeNode,
    Tree
};
