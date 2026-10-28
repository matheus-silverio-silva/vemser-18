package exercicio1;

public class ProdutoDigital extends Produto {
    private double tamanhoArquivoMB ;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }
    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }
    public void setTamanhoArquivoMB(double taxaDownload) {
        this.tamanhoArquivoMB = taxaDownload;
    }
    @Override
    public double calcularPrecoFinal() {
            return getPrecoBase() + (this.tamanhoArquivoMB * 0.10);
    }
}
