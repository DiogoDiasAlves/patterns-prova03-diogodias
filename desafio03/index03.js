class Item {
    constructor(produto, quantidade) {
        this.produto = produto;
        this.quantidade = quantidade;
    }
}

class Pedido {
    constructor() {
        this.itens = [];
    }

    adicionarItem(produto, quantidade) {
        const item = new Item(produto, quantidade);
        this.itens.push(item);
        return item;
    }
}

const pedido = new Pedido();

pedido.adicionarItem("Notebook", 1);
pedido.adicionarItem("Mouse", 2);

pedido.itens.forEach(i => {
    console.log(`${i.produto} - ${i.quantidade}`);
});
