package exercicio1;

public class ProdutoPromocional extends Produto {
    private double desconto;

    public ProdutoPromocional(String nome, double precoBase, double desconto) {
        super(nome, precoBase);
        this.desconto = desconto;
    }
    public double getDesconto() {
        return desconto;
    }
    public void setDesconto(double desconto) {
        this.desconto = desconto;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() * (1 - this.desconto / 100);
    }
}
