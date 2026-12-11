package exercicio3;

public class Arqueiro extends Personagem {
    private static final int CHANCE_CRITICO = 20; // em %

    public Arqueiro(String nome, int vida, int nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public void atacar(Personagem alvo) {
        int dano = getNivel() * 10;
        if ((int) (Math.random() * 100) < CHANCE_CRITICO) {
            dano *= 2;
            System.out.println(getNome() + " acertou um ataque crítico!");
        }
        System.out.println(getNome() + " disparou uma flecha em \" + alvo.getNome() + \" causando \" + dano + \" de dano.");
        alvo.receberDano(dano);
    }
}
