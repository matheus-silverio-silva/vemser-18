package exercicio2;

public class Caminhao extends Veiculo {
    private double capacidadeCarga;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int ano, double precoBase, double capacidadeCarga, int quantidadeEixos) {
        super(marca, modelo, ano, precoBase);
        this.capacidadeCarga = capacidadeCarga;
        this.quantidadeEixos = quantidadeEixos;
    }

    public double getCapacidadeCarga() {
        return capacidadeCarga;
    }
    public void setCapacidadeCarga(double capacidadeCarga) {
        this.capacidadeCarga = capacidadeCarga;
    }
    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }
    public void setQuantidadeEixos(int quantidadeEixos) {
        this.quantidadeEixos = quantidadeEixos;
    }

    @Override
    public double calcularImposto() {
        return getPrecoBase() + (this.capacidadeCarga > 10000 ? 1000 : 0) + (this.quantidadeEixos > 3 ? 500 : 0);
    }
}
