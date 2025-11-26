class Desconto {
    aplicar(preco) {
        throw new Error("Método aplicar() deve ser implementado.");
    }
}


class DescontoNatal extends Desconto {
    aplicar(preco) {
        return preco * 0.80; 
    }
}

class DescontoBlackFriday extends Desconto {
    aplicar(preco) {
        return preco * 0.50; 
    }
}


class CalculadoraPreco {
    calcular(preco, desconto) {
        return desconto.aplicar(preco);
    }
}

const calc = new CalculadoraPreco();

console.log("Preço com desconto de Natal:", calc.calcular(100, new DescontoNatal()));
console.log("Preço com desconto de Black Friday:", calc.calcular(100, new DescontoBlackFriday()));
