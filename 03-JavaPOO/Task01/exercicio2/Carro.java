package exercicio2;

public class Carro extends Veiculo {
    private int numeroPortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int ano, double precoBase, int numeroPortas, boolean temArCondicionado) {
        super(marca, modelo, ano, precoBase);
        this.numeroPortas = numeroPortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getNumeroPortas() {
        return numeroPortas;
    }

    public void setNumeroPortas(int numeroPortas) {
        this.numeroPortas = numeroPortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    public void setTemArCondicionado(boolean temArCondicionado) {
        this.temArCondicionado = temArCondicionado;
    }

    @Override
    public double calcularImposto() {
        return getPrecoBase() + (this.temArCondicionado ? 100 : 0) + (this.numeroPortas > 2 ? 500 : 0);
    }
}
