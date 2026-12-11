package exercicio4;

public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, int numeroConta) {
        super(titular, numeroConta);
    }

    public void renderRendimento(double taxa) {
        double juros = getSaldo() * (taxa / 100);
        System.out.println("Rendimento de R$" + juros + " aplicado à poupança.");
        depositar(juros);
    }

    @Override
    public void sacar(double valor) {
        if (valor <= getSaldo()) {
            super.sacar(valor);
        } else {
            System.out.println("Saque negado: a poupança não permite saldo negativo.");
        }
    }
}
