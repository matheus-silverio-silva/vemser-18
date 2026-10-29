package exercicio2;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Veiculo[] frota = new Veiculo[2];

        for (int i = 0; i < frota.length; i++) {
            System.out.println("--- Veículo " + (i + 1) + " ---");
            System.out.print("Tipo (1 - Carro, 2 - Caminhão): ");
            int tipo = scanner.nextInt();
            scanner.nextLine();
            System.out.print("Marca: ");
            String marca = scanner.nextLine();
            System.out.print("Modelo: ");
            String modelo = scanner.nextLine();
            System.out.print("Ano de fabricação: ");
            int anoFabricacao = scanner.nextInt();
            System.out.print("Preço base: ");
            double precoBase = scanner.nextDouble();

            if (tipo == 1) {
                System.out.print("Quantidade de portas: ");
                int quantidadePortas = scanner.nextInt();
                System.out.print("Tem ar-condicionado (true/false): ");
                boolean temArCondicionado = scanner.nextBoolean();
                frota[i] = new Carro(marca, modelo, anoFabricacao, precoBase, quantidadePortas, temArCondicionado);
            } else {
                System.out.print("Capacidade de carga (toneladas): ");
                double capacidadeCargaToneladas = scanner.nextDouble();
                System.out.print("Quantidade de eixos: ");
                int quantidadeEixos = scanner.nextInt();
                frota[i] = new Caminhao(marca, modelo, anoFabricacao, precoBase, capacidadeCargaToneladas, quantidadeEixos);
            }
            scanner.nextLine();
        }

        for (Veiculo veiculo : frota) {
            System.out.println();
            veiculo.exibirInformacoes();
            System.out.println("Imposto: R$ " + veiculo.calcularImposto());
        }

        scanner.close();
    }
}
