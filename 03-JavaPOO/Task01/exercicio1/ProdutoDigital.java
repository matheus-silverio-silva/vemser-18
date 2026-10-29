package exercicio1;

public class ProdutoDigital extends Produto {
    private static final double TAXA_POR_MB = 0.10;

    private double tamanhoArquivoMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }
    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }
    public void setTamanhoArquivoMB(double tamanhoArquivoMB) {
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }
    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + (this.tamanhoArquivoMB * TAXA_POR_MB);
    }
}
