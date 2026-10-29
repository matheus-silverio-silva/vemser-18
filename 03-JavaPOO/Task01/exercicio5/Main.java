package exercicio5;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Imovel[] portfolio = new Imovel[2];

        for (int i = 0; i < portfolio.length; i++) {
            System.out.println("--- Imóvel " + (i + 1) + " ---");
            System.out.print("Tipo (1 - Apartamento, 2 - Casa): ");
            int tipo = scanner.nextInt();
            scanner.nextLine();
            System.out.print("Endereço: ");
            String endereco = scanner.nextLine();
            System.out.print("Área total (m): ");
            double areaTotal = scanner.nextDouble();
            System.out.print("Valor base do aluguel: ");
            double valorBaseAluguel = scanner.nextDouble();

            if (tipo == 1) {
                System.out.print("Número do andar: ");
                int numeroAndar = scanner.nextInt();
                System.out.print("Valor do condomínio: ");
                double valorCondominio = scanner.nextDouble();
                portfolio[i] = new Apartamento(endereco, areaTotal, valorBaseAluguel, numeroAndar, valorCondominio);
            } else {
                System.out.print("Tamanho do quintal (m): ");
                double tamanhoQuintal = scanner.nextDouble();
                System.out.print("Possui piscina (true/false): ");
                boolean possuiPiscina = scanner.nextBoolean();
                portfolio[i] = new Casa(endereco, areaTotal, valorBaseAluguel, tamanhoQuintal, possuiPiscina);
            }
            scanner.nextLine();
        }

        for (Imovel imovel : portfolio) {
            System.out.println();
            System.out.println("Endereço: " + imovel.getEndereco());
            System.out.println("Área total: " + imovel.getAreaTotal() + " m²");
            imovel.calcularValorTotalLocacao();
        }

        scanner.close();
    }
}
