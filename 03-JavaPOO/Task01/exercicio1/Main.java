package exercicio1;

public class Main {
    public static void main(String[] args) {
        Produto[] produtos = new Produto[3];
        produtos[0] = new ProdutoFisico("Notebook", 3500.00, 2.5, 8.00);
        produtos[1] = new ProdutoDigital("E-book", 50.00, 20);
        produtos[2] = new ProdutoPromocional("Tênis", 300.00, 20);

        for (Produto produto : produtos) {
            System.out.println(produto.getNome());
            System.out.println("Preço base: R$ " + produto.getPrecoBase());
            System.out.println("Preço final: R$ " + produto.calcularPrecoFinal());
            System.out.println();
        }
    }
}
