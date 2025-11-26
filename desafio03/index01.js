class Funcionario {
    constructor(nome, salarioBase) {
        this.nome = nome;
        this.salarioBase = salarioBase;
    }
}


class CalculadoraSalario {
    calcularSalario(funcionario) {
        return funcionario.salarioBase * 1.10; 
    }
}


class RelatorioFuncionario {
    imprimir(funcionario, salarioFinal) {
        console.log("Funcionário:", funcionario.nome);
        console.log("Salário final:", salarioFinal);
    }
}


const f = new Funcionario("Ana", 3000);
const calculadora = new CalculadoraSalario();
const relatorio = new RelatorioFuncionario();

const salarioFinal = calculadora.calcularSalario(f);
relatorio.imprimir(f, salarioFinal);
