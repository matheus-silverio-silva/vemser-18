package exercicio3;

public class Guerreiro extends Personagem {
    private int armadura;

    public Guerreiro(String nome, int vida, int nivel, int armadura) {
        super(nome, vida, nivel);
        this.armadura = armadura;
    }

    public int getArmadura() {
        return armadura;
    }
    public void setArmadura(int armadura) {
        this.armadura = armadura;
    }

    @Override
    public void receberDano(int dano) {
        int danoReduzido = Math.max(0, dano - this.armadura);
        super.receberDano(danoReduzido);
    }
}
