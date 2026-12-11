package exercicio6;

import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        ArrayList<Ingresso> ingressos = new ArrayList<>();

        System.out.print("Quantos ingressos deseja cadastrar? ");
        int quantidade = scanner.nextInt();
        scanner.nextLine();

        for (int i = 0; i < quantidade; i++) {
            System.out.println("--- Ingresso " + (i + 1) + " ---");
            System.out.print("Tipo (1 - VIP, 2 - Meia): ");
            int tipo = scanner.nextInt();
            scanner.nextLine();
            System.out.print("Nome do evento: ");
            String nomeEvento = scanner.nextLine();
            System.out.print("Preço base: ");
            double precoBase = scanner.nextDouble();

            if (tipo == 1) {
                System.out.print("Valor do camarote: ");
                double valorCamarote = scanner.nextDouble();
                System.out.print("Tem open bar (true/false): ");
                boolean temOpenBar = scanner.nextBoolean();
                ingressos.add(new IngressoVIP(nomeEvento, precoBase, valorCamarote, temOpenBar));
            } else {
                scanner.nextLine();
                System.out.print("Documento comprobatório: ");
                String documento = scanner.nextLine();
                System.out.print("Percentual de desconto (ex.: 0,5 para 50%): ");
                double percentualDesconto = scanner.nextDouble();
                ingressos.add(new IngressoMeia(nomeEvento, precoBase, documento, percentualDesconto));
            }
            scanner.nextLine();
        }

        for (Ingresso ingresso : ingressos) {
            System.out.println();
            System.out.println("Evento: " + ingresso.getNomeEvento());
            ingresso.calcularPrecoFinal();
        }

        scanner.close();
    }
}
