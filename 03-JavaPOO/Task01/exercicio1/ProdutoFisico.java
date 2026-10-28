package exercicio1;

public class ProdutoFisico extends Produto {
    private double peso;
    private double taxaFrete;

    public ProdutoFisico(String nome, double precoBase, double peso) {
        super(nome, precoBase);
        this.peso = peso;
        this.taxaFrete = calcularTaxaFrete();
    }
    public double getPeso() {
        return peso;
    }
    public void setPeso(double peso) {
        this.peso = peso;
    }
    public double getTaxaFrete() {
        return taxaFrete;
    }
    public void setTaxaFrete(double taxaFrete) {
        this.taxaFrete = taxaFrete;
    }
    public double calcularTaxaFrete() {
        return this.peso * (this.taxaFrete / 100);
    }
    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + calcularTaxaFrete();
    }
}
