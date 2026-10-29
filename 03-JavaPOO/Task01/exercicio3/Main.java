package exercicio3;

public class Main {
    public static void main(String[] args) {
        Guerreiro guerreiro = new Guerreiro("Thor", 100, 3, 5);
        Mago mago = new Mago("Merlin", 80, 2, 50);
        Arqueiro arqueiro = new Arqueiro("Legolas", 90, 3);

        guerreiro.atacar(mago);
        mago.atacar(guerreiro);
        arqueiro.atacar(mago);
        mago.atacar(arqueiro);
        mago.atacar(arqueiro);
        arqueiro.atacar(mago);
    }
}
