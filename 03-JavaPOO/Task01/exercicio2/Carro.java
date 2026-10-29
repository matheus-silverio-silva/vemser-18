package exercicio2;

public class Carro extends Veiculo {
    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public void setQuantidadePortas(int quantidadePortas) {
        this.quantidadePortas = quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    public void setTemArCondicionado(boolean temArCondicionado) {
        this.temArCondicionado = temArCondicionado;
    }

    @Override
    public double calcularImposto() {
        return getPrecoBase() + (this.temArCondicionado ? 100 : 0) + (this.quantidadePortas > 2 ? 500 : 0);
    }
    @Override
    public void exibirInformacoes() {
        super.exibirInformacoes();
        System.out.println("Quantidade de portas: " + this.quantidadePortas);
        System.out.println("Tem ar-condicionado: " + this.temArCondicionado);
    }
}
