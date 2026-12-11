// Script único compartilhado pelas 3 páginas (index, planos e contato)
// O operador ?. evita erro quando o elemento não existe na página atual.
// ----------------------------------------------------

// 1. Aumentar e diminuir tamanho da fonte
const btnAumentarFonte = document.getElementById("btn-aumentar-fonte");
const btnDiminuirFonte = document.getElementById("btn-diminuir-fonte");

let tamanhoFontePercentual = 100;
const MIN_FONTE = 80;
const MAX_FONTE = 140;
const PASSO_FONTE = 10;

function aplicarTamanhoFonte() {
  // o CSS usa rem, então mudar a fonte do <html> escala a página toda
  document.documentElement.style.fontSize = `${tamanhoFontePercentual}%`;
}

btnAumentarFonte?.addEventListener("click", () => {
  if (tamanhoFontePercentual < MAX_FONTE) {
    tamanhoFontePercentual += PASSO_FONTE;
    aplicarTamanhoFonte();
  }
});

btnDiminuirFonte?.addEventListener("click", () => {
  if (tamanhoFontePercentual > MIN_FONTE) {
    tamanhoFontePercentual -= PASSO_FONTE;
    aplicarTamanhoFonte();
  }
});

// 2. Alto contraste (botão de alternância com aria-pressed)
const btnAltoContraste = document.getElementById("btn-alto-contraste");

btnAltoContraste?.addEventListener("click", () => {
  // toggle devolve true quando a classe foi adicionada
  const ativo = document.body.classList.toggle("alto-contraste");
  btnAltoContraste.setAttribute("aria-pressed", String(ativo));
});

// 3. Alterar filtro da imagem do banner (index.html)
const btnFiltroImagem = document.getElementById("btn-filtro-imagem");
const imagemBanner = document.getElementById("imagem-banner");
const filtrosImagem = [
  "none",
  "grayscale(100%)",
  "contrast(1.25) saturate(1.2)",
];
let indiceFiltro = 0;

btnFiltroImagem?.addEventListener("click", () => {
  if (!imagemBanner) return;

  indiceFiltro = (indiceFiltro + 1) % filtrosImagem.length;
  imagemBanner.style.filter = filtrosImagem[indiceFiltro];
  btnFiltroImagem.setAttribute("aria-pressed", String(indiceFiltro !== 0));
});

// 4. Ano atual no rodapé
const anoAtual = document.getElementById("ano-atual");
if (anoAtual) {
  anoAtual.textContent = new Date().getFullYear();
}

// 5. Formulário de contato (contato.html)
// A validação é a nativa do HTML5 (required, type, pattern, minlength):
// o evento submit só acontece quando todos os campos estão válidos.
const formContato = document.getElementById("form-contato");
const mensagemEnvio = document.getElementById("mensagem-envio");

formContato?.addEventListener("submit", (evento) => {
  evento.preventDefault(); // sem back-end: apenas simula o envio
  if (mensagemEnvio) {
    mensagemEnvio.textContent =
      "Solicitação enviada! Vamos entrar em contato em até 1 dia útil.";
  }
  formContato.reset();
});
