let jogosFavoritos = ["The Legend of Zelda", "Minecraft", "God of War"];
let usuarioValido = "aluno";
let senhaValida = "fiap2025";

function iniciarAplicacao() {
  configurarEventos();
  renderizarLista();
}

function configurarEventos() {
  document.getElementById("formLogin").addEventListener("submit", fazerLogin);
  document.getElementById("btnAdicionarFim").addEventListener("click", adicionarAoFinal);
  document.getElementById("btnAdicionarInicio").addEventListener("click", adicionarAoInicio);
}

function fazerLogin(evento) {
  evento.preventDefault();

  let usuario = document.getElementById("usuario").value.trim();
  let senha = document.getElementById("senha").value.trim();

  limparErroLogin();

  if (usuario === "" || senha === "") {
    mostrarErroLogin("Preencha usuário e senha.");
    return;
  }

  if (usuario !== usuarioValido || senha !== senhaValida) {
    mostrarErroLogin("Usuário ou senha incorretos.");
    return;
  }

  mostrarTelaPrincipal();
}

function mostrarTelaPrincipal() {
  document.getElementById("telaLogin").classList.add("oculto");
  document.getElementById("telaPrincipal").classList.remove("oculto");
  renderizarLista();
}

function adicionarAoFinal() {
  let jogo = obterValorDoCampoJogo();

  if (jogo === "") {
    mostrarErroCrud("Digite o nome de um jogo.");
    return;
  }

  jogosFavoritos.push(jogo);
  limparCampoJogo();
  limparErroCrud();
  renderizarLista();
}

function adicionarAoInicio() {
  let jogo = obterValorDoCampoJogo();

  if (jogo === "") {
    mostrarErroCrud("Digite o nome de um jogo.");
    return;
  }

  jogosFavoritos.unshift(jogo);
  limparCampoJogo();
  limparErroCrud();
  renderizarLista();
}

function editarItem(indice) {
  let novoNome = prompt("Edite o nome do jogo:", jogosFavoritos[indice]);

  if (novoNome === null) {
    return;
  }

  novoNome = novoNome.trim();

  if (novoNome === "") {
    mostrarErroCrud("O jogo não pode ser salvo vazio.");
    return;
  }

  jogosFavoritos[indice] = novoNome;
  limparErroCrud();
  renderizarLista();
}

function removerItem(indice) {
  jogosFavoritos.splice(indice, 1);
  limparErroCrud();
  renderizarLista();
}

function renderizarLista() {
  let lista = document.getElementById("listaJogos");

  lista.innerHTML = "";

  for (let indice = 0; indice < jogosFavoritos.length; indice++) {
    lista.appendChild(criarItemDaLista(jogosFavoritos[indice], indice));
  }
}

function criarItemDaLista(jogo, indice) {
  let item = document.createElement("li");
  let texto = document.createElement("span");
  let areaAcoes = document.createElement("div");
  let botaoEditar = document.createElement("button");
  let botaoRemover = document.createElement("button");

  texto.textContent = jogo;
  areaAcoes.className = "acoes";

  botaoEditar.textContent = "Editar";
  botaoEditar.addEventListener("click", function () {
    editarItem(indice);
  });

  botaoRemover.textContent = "Remover";
  botaoRemover.addEventListener("click", function () {
    removerItem(indice);
  });

  areaAcoes.appendChild(botaoEditar);
  areaAcoes.appendChild(botaoRemover);

  item.appendChild(texto);
  item.appendChild(areaAcoes);

  return item;
}

function obterValorDoCampoJogo() {
  return document.getElementById("nomeJogo").value.trim();
}

function limparCampoJogo() {
  document.getElementById("nomeJogo").value = "";
}

function mostrarErroLogin(mensagem) {
  document.getElementById("erroLogin").textContent = mensagem;
}

function limparErroLogin() {
  document.getElementById("erroLogin").textContent = "";
}

function mostrarErroCrud(mensagem) {
  document.getElementById("erroCrud").textContent = mensagem;
}

function limparErroCrud() {
  document.getElementById("erroCrud").textContent = "";
}

iniciarAplicacao();