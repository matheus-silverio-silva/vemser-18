"use strict";

const WHATSAPP_NUMERO = "5541985004750";

const livrosEstante = [
  { id: "casmurro", titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899, genero: "romance", estado: "Capa com marcas de uso", preco: 18, cor: "cor-tomate", altura: 250 },
  { id: "secas", titulo: "Vidas Secas", autor: "Graciliano Ramos", ano: 1938, genero: "romance", estado: "Bom estado", preco: 22, cor: "cor-noite", altura: 285 },
  { id: "distraidos", titulo: "Distraídos Venceremos", autor: "Paulo Leminski", ano: 1987, genero: "poesia", estado: "Dedicatória na folha de rosto", preco: 35, cor: "cor-rosa", altura: 265 },
  { id: "lacos", titulo: "Laços de Família", autor: "Clarice Lispector", ano: 1960, genero: "contos", estado: "Bom estado", preco: 28, cor: "cor-verde", altura: 300 },
  { id: "capitaes", titulo: "Capitães da Areia", autor: "Jorge Amado", ano: 1937, genero: "romance", estado: "Páginas amareladas", preco: 20, cor: "cor-azul", altura: 245 },
  { id: "rosa", titulo: "A Rosa do Povo", autor: "Carlos Drummond de Andrade", ano: 1945, genero: "poesia", estado: "Grifos a lápis", preco: 24, cor: "cor-gelo", altura: 275 },
  { id: "sagarana", titulo: "Sagarana", autor: "João Guimarães Rosa", ano: 1946, genero: "contos", estado: "Lombada restaurada", preco: 32, cor: "cor-tomate", altura: 310 },
  { id: "severina", titulo: "Morte e Vida Severina", autor: "João Cabral de Melo Neto", ano: 1955, genero: "poesia", estado: "Bom estado", preco: 26, cor: "cor-noite", altura: 260 },
];

const cores = ["cor-azul", "cor-verde", "cor-tomate", "cor-rosa", "cor-noite"];
let pedido = []; // livros que a pessoa separou

// 2. SELETORES
const porId = (id) => document.getElementById(id);

const menu = porId("menu");
const btnMenu = porId("btn-menu");
const btnContraste = porId("btn-contraste");
const botoesFiltro = document.querySelectorAll(".btn-filtro");
const listaEstante = porId("lista-estante");
const formBusca = porId("form-busca");
const btnBuscar = porId("btn-buscar");
const statusBusca = porId("status-busca");
const listaBusca = porId("lista-busca");
const formPedido = porId("form-pedido");
const camposEndereco = porId("campos-endereco");
const inputCep = porId("cep");
const statusCep = porId("status-cep");
const statusPedido = porId("status-pedido");

const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function criar(tag, classe = "", texto = "") {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

// encodeURIComponent converte acentos, espaços e quebras de linha para a URL
function montarLinkWhatsapp(mensagem) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

// 4. CARDS
function criarCapa(livro) {
  const capa = criar("div", `capa ${livro.cor}`);
  capa.setAttribute("aria-hidden", "true"); // título e autor se repetem no card
  capa.append(
    criar("span", "capa-titulo", livro.titulo),
    criar("span", "capa-autor", livro.autor),
  );

  if (livro.imagem) {
    const img = criar("img");
    img.src = livro.imagem;
    img.alt = "";
    img.loading = "lazy";
    // Se a foto falhar, sobra a capa desenhada em CSS que está atrás dela
    img.addEventListener("error", () => img.remove());
    capa.append(img);
  }
  return capa;
}

function criarCard(livro) {
  const card = criar("article", "card");
  card.id = `livro-${livro.id}`;

  const autorAno = livro.ano ? `${livro.autor}, ${livro.ano}` : livro.autor;
  const acoes = criar("div", "card-acoes");

  const btnSeparar = criar("button", "btn btn-contorno");
  btnSeparar.type = "button";
  btnSeparar.dataset.id = livro.id;
  btnSeparar.addEventListener("click", () => alternarNoPedido(livro));

  const linkDuvida = criar("a", "btn btn-whatsapp", "Perguntar");
  linkDuvida.href = montarLinkWhatsapp(
    `Olá! Vi no site o livro "${livro.titulo}", de ${livro.autor}. Pode me falar mais sobre ele?`,
  );
  linkDuvida.target = "_blank";
  linkDuvida.rel = "noopener noreferrer";
  linkDuvida.append(criar("span", "so-leitor", ` sobre ${livro.titulo} no WhatsApp (abre em nova aba)`));

  acoes.append(btnSeparar, linkDuvida);
  card.append(
    criarCapa(livro),
    criar("h3", "", livro.titulo),
    criar("p", "card-autor", autorAno),
    criar("p", "card-estado", livro.estado),
    criar("p", "card-preco", livro.preco ? formatarPreco(livro.preco) : "Preço a confirmar"),
    acoes,
  );
  return card;
}

function renderizarEstante(filtro = "todos") {
  const filtrados = filtro === "todos"
    ? livrosEstante
    : livrosEstante.filter((livro) => livro.genero === filtro);

  listaEstante.replaceChildren(...filtrados.map(criarCard));
  porId("status-estante").textContent = `${filtrados.length} livros exibidos.`;
  atualizarBotoesSeparar();
}

function selecionarFiltro(filtro) {
  botoesFiltro.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.filtro === filtro));
  });
  renderizarEstante(filtro);
}

function renderizarLombadas() {
  const itens = livrosEstante.map((livro) => {
    const item = criar("li");
    const link = criar("a", `lombada ${livro.cor}`, livro.titulo);
    link.href = `#livro-${livro.id}`;
    link.style.setProperty("--altura", `${livro.altura}px`);
    // Se houver filtro ativo, o card pode não estar na tela: mostra todos antes
    link.addEventListener("click", () => selecionarFiltro("todos"));
    item.append(link);
    return item;
  });
  porId("lombadas").replaceChildren(...itens);
}

// 5. PEDIDO
const estaNoPedido = (id) => pedido.some((livro) => livro.id === id);

function alternarNoPedido(livro) {
  pedido = estaNoPedido(livro.id)
    ? pedido.filter((item) => item.id !== livro.id)
    : [...pedido, livro];
  renderizarPedido();
}

function atualizarBotoesSeparar() {
  document.querySelectorAll(".card button[data-id]").forEach((btn) => {
    const separado = estaNoPedido(btn.dataset.id);
    const titulo = btn.closest(".card").querySelector("h3").textContent;
    btn.textContent = separado ? "Separado" : "Separar";
    btn.setAttribute("aria-pressed", String(separado));
    btn.setAttribute("aria-label", `${btn.textContent}: ${titulo}`);
  });
}

function textoTotal() {
  const total = pedido.reduce((soma, livro) => soma + (livro.preco ?? 0), 0);
  const aConfirmar = pedido.filter((livro) => !livro.preco).length;
  if (aConfirmar === pedido.length) return "Total: a confirmar";
  return `Total: ${formatarPreco(total)}${aConfirmar ? ` + ${aConfirmar} a confirmar` : ""}`;
}

function renderizarPedido() {
  const itens = pedido.map((livro) => {
    const item = criar("li", "item-pedido");
    const texto = criar("div");
    texto.append(
      criar("strong", "", livro.titulo),
      criar("span", "", livro.preco ? formatarPreco(livro.preco) : "Encomenda, preço a confirmar"),
    );
    const btnTirar = criar("button", "btn btn-contorno", "Tirar");
    btnTirar.type = "button";
    btnTirar.setAttribute("aria-label", `Tirar do pedido: ${livro.titulo}`);
    btnTirar.addEventListener("click", () => {
      alternarNoPedido(livro);
      porId("titulo-pedido").focus({ preventScroll: true }); // o botão clicado deixou de existir
    });
    item.append(texto, btnTirar);
    return item;
  });

  porId("lista-pedido").replaceChildren(...itens);
  porId("pedido-vazio").hidden = pedido.length > 0;
  porId("total-pedido").textContent = pedido.length ? textoTotal() : "";
  porId("contador-pedido").textContent = pedido.length;
  statusPedido.textContent = "";
  atualizarBotoesSeparar();
}

async function buscarLivros(termo) {
  const parametros = new URLSearchParams({
    q: `${termo} language:por`, // só obras com edição em português
    lang: "pt",
    limit: "8",
    fields: "key,title,author_name,first_publish_year,cover_i",
  });

  const resposta = await fetch(`https://openlibrary.org/search.json?${parametros}`);
  if (!resposta.ok) throw new Error(`Open Library respondeu ${resposta.status}`);
  const dados = await resposta.json();

  // Converte o formato da API para o mesmo formato dos livros da estante
  return dados.docs.map((doc, indice) => ({
    id: doc.key.split("/").pop(),
    titulo: doc.title,
    autor: doc.author_name?.[0] ?? "Autor não informado",
    ano: doc.first_publish_year,
    estado: "Sob encomenda",
    preco: null,
    cor: cores[indice % cores.length],
    imagem: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : null,
  }));
}

async function aoBuscar(evento) {
  evento.preventDefault();
  const termo = porId("termo").value.trim();
  if (!termo) return;

  btnBuscar.disabled = true;
  statusBusca.textContent = "Buscando...";
  listaBusca.replaceChildren();

  try {
    const livros = await buscarLivros(termo);
    listaBusca.replaceChildren(...livros.map(criarCard));
    atualizarBotoesSeparar();
    statusBusca.textContent = livros.length
      ? `Resultados para "${termo}": ${livros.length}`
      : `Nada encontrado para "${termo}". Confira a grafia ou tente só o sobrenome do autor.`;
  } catch (erro) {
    console.error("Erro na busca de livros:", erro);
    statusBusca.textContent = "A busca não respondeu. Verifique sua conexão e tente de novo.";
  } finally {
    btnBuscar.disabled = false;
  }
}

// API 2: ViaCEP, preenche o endereço
async function consultarCep(cep) {
  statusCep.textContent = "Buscando endereço...";

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep.replace("-", "")}/json/`);
    if (!resposta.ok) throw new Error(`ViaCEP respondeu ${resposta.status}`);
    const dados = await resposta.json();

    if (inputCep.value !== cep) return; // a pessoa mudou o CEP durante a busca

    if (dados.erro) {
      statusCep.textContent = "CEP não encontrado. Confira os números ou preencha o endereço.";
      return;
    }

    porId("rua").value = dados.logradouro;
    porId("bairro").value = dados.bairro;
    porId("cidade").value = `${dados.localidade}/${dados.uf}`;
    ["rua", "bairro", "cidade"].forEach((id) => mostrarErro(porId(id), ""));
    statusCep.textContent = "Endereço preenchido pelo CEP.";
  } catch (erro) {
    console.error("Erro no ViaCEP:", erro);
    if (inputCep.value === cep) {
      statusCep.textContent = "Não foi possível buscar o CEP. Preencha o endereço.";
    }
  }
}

function mostrarErro(campo, mensagem) {
  porId(`erro-${campo.id}`).textContent = mensagem;
  if (mensagem) campo.setAttribute("aria-invalid", "true");
  else campo.removeAttribute("aria-invalid");
}

function validarFormulario() {
  const campos = [...formPedido.querySelectorAll("input[data-erro]")];
  campos.forEach((campo) => {
    campo.value = campo.value.trim();
    mostrarErro(campo, campo.checkValidity() ? "" : campo.dataset.erro);
  });

  const primeiroInvalido = campos.find((campo) => !campo.checkValidity());
  primeiroInvalido?.focus();
  return !primeiroInvalido;
}

function montarMensagemPedido(dados) {
  const livros = pedido.map((livro) =>
    `- ${livro.titulo} (${livro.autor}): ${livro.preco ? formatarPreco(livro.preco) : "encomenda"}`);

  const entrega = dados.get("entrega") === "enviar"
    ? `Entrega: ${dados.get("rua")}, ${dados.get("numero")}, ${dados.get("bairro")}, ${dados.get("cidade")}, CEP ${dados.get("cep")}`
    : "Vou retirar no balcão.";

  return [
    `Olá! Sou ${dados.get("nome")} e quero fechar este pedido:`,
    ...livros,
    textoTotal(),
    entrega,
  ].join("\n");
}

function aoEnviarPedido(evento) {
  evento.preventDefault();
  statusPedido.textContent = "";

  if (pedido.length === 0) {
    statusPedido.textContent = "Separe pelo menos um livro antes de enviar.";
    return;
  }
  if (!validarFormulario()) return;

  const url = montarLinkWhatsapp(montarMensagemPedido(new FormData(formPedido)));
  window.open(url, "_blank", "noopener");

  // Link de reserva, caso o navegador bloqueie a nova aba
  const link = criar("a", "", "Abrir a conversa");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  statusPedido.replaceChildren("Pedido pronto. Toque em enviar no WhatsApp para concluir. ", link);
}

// 8. ALTO CONTRASTE
function aplicarContraste(ativo) {
  document.body.classList.toggle("alto-contraste", ativo);
  btnContraste.setAttribute("aria-pressed", String(ativo));
}

// O localStorage pode estar bloqueado no navegador, por isso o try/catch
function lerContrasteSalvo() {
  try {
    return localStorage.getItem("alto-contraste") === "true";
  } catch {
    return false;
  }
}

function salvarContraste(ativo) {
  try {
    localStorage.setItem("alto-contraste", String(ativo));
  } catch {
    // sem armazenamento, o tema vale só para esta visita
  }
}

// 9. EVENTOS
function alternarMenu(abrir) {
  menu.classList.toggle("aberto", abrir);
  btnMenu.setAttribute("aria-expanded", String(abrir));
}

btnMenu.addEventListener("click", () => alternarMenu(!menu.classList.contains("aberto")));
menu.addEventListener("click", (evento) => {
  if (evento.target.closest("a")) alternarMenu(false);
});
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && menu.classList.contains("aberto")) {
    alternarMenu(false);
    btnMenu.focus();
  }
});

btnContraste.addEventListener("click", () => {
  const ativo = !document.body.classList.contains("alto-contraste");
  aplicarContraste(ativo);
  salvarContraste(ativo);
});

botoesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => selecionarFiltro(btn.dataset.filtro));
});

formBusca.addEventListener("submit", aoBuscar);
formPedido.addEventListener("submit", aoEnviarPedido);

formPedido.querySelectorAll('input[name="entrega"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    const retirar = radio.value === "retirar";
    camposEndereco.hidden = retirar;
    camposEndereco.disabled = retirar;
  });
});

inputCep.addEventListener("input", () => {
  inputCep.value = inputCep.value
    .replace(/\D/g, "")
    .slice(0, 8)
    .replace(/^(\d{5})(\d)/, "$1-$2");
  if (inputCep.value.length === 9) {
    mostrarErro(inputCep, "");
    consultarCep(inputCep.value);
  }
});

// 10. INICIALIZAÇÃO
porId("link-whatsapp").href = montarLinkWhatsapp("Olá! Vim pelo site e gostaria de tirar uma dúvida.");
aplicarContraste(lerContrasteSalvo());
renderizarLombadas();
renderizarEstante();
renderizarPedido();
