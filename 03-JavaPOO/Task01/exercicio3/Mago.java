package exercicio3;

public class Mago extends Personagem {
    private static final int CUSTO_MANA = 25;

    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    @Override
    public void atacar(Personagem alvo) {
        if (this.mana >= CUSTO_MANA) {
            this.mana -= CUSTO_MANA;
            int dano = getNivel() * 10;
            System.out.println(getNome() + " lançou um feitiço em " + alvo.getNome() + " causando " + dano
                    + " de dano. Mana restante: " + this.mana);
            alvo.receberDano(dano);
        } else {
            System.out.println(getNome() + " não tem mana suficiente para atacar.");
        }
    }
}
