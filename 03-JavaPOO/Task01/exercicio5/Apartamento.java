package exercicio5;

public class Apartamento extends Imovel {
    private int numeroAndar;
    private double valorCondominio ;

    public Apartamento(String endereco, double areaTotal, double valorBaseAluguel, int numeroAndar, double valorCondominio) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.numeroAndar = numeroAndar;
        this.valorCondominio = valorCondominio;
    }

    public int getNumeroAndar() {
        return numeroAndar;
    }
    public void setNumeroAndar(int numeroAndar) {
        this.numeroAndar = numeroAndar;
    }
    public double getValorCondominio() {
        return valorCondominio;
    }
    public void setValorCondominio(double valorCondominio) {
        this.valorCondominio = valorCondominio;
    }

    @Override
    public void calcularValorTotalLocacao() {
        double valorTotal = getValorBaseAluguel() + getValorCondominio();
        System.out.println("Valor total da locação do apartamento: R$ " + valorTotal);
    }
}
