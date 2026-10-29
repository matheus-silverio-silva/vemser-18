package exercicio6;

public class IngressoVIP extends Ingresso {
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVIP(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public void setValorCamarote(double valorCamarote) {
        this.valorCamarote = valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }

    public void setTemOpenBar(boolean temOpenBar) {
        this.temOpenBar = temOpenBar;
    }

    @Override
    public void calcularPrecoFinal() {
        double precoFinal = getPrecoBase() + valorCamarote;
        if (temOpenBar) {
            precoFinal += 50.0;
        }
        System.out.println("Preço final do ingresso VIP: R$ " + precoFinal);
    }
}
