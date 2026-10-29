package exercicio4;

public class Main {
    public static void main(String[] args) {
        ContaCorrente corrente = new ContaCorrente("Ana", 1, 1000.0);
        ContaPoupanca poupanca = new ContaPoupanca("Bia", 2);

        corrente.depositar(200);
        corrente.sacar(1000);
        corrente.sacar(500);
        System.out.println("Saldo da conta corrente: R$ " + corrente.getSaldo());
        System.out.println();

        poupanca.depositar(500);
        poupanca.sacar(800);
        poupanca.sacar(100);
        poupanca.renderRendimento(10);
        System.out.println("Saldo da poupança: R$ " + poupanca.getSaldo());
    }
}
