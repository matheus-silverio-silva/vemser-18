package exercicio4;

public class ContaCorrente extends ContaBancaria {
    private double limiteChequeEspecial;

    public ContaCorrente(String titular, int numeroConta, double limiteChequeEspecial) {
        super(titular, numeroConta);
        this.limiteChequeEspecial = limiteChequeEspecial;
    }

    public double getLimiteChequeEspecial() {
        return limiteChequeEspecial;
    }

    @Override
    public void sacar(double valor) {
        if (valor <= getSaldo() + limiteChequeEspecial) {
            super.sacar(valor);
        } else {
            System.out.println("Saque negado: ultrapassa o limite do cheque especial.");
        }
    }
}
