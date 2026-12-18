// ===== Dados =====
let itens = [];
let proximoId = 1;

// ===== Elementos da página =====
const form = document.getElementById("form-item");
const inputId = document.getElementById("item-id");
const inputNome = document.getElementById("item-nome");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const lista = document.getElementById("lista-itens");
const mensagem = document.getElementById("mensagem");

// ===== CREATE =====
function criarItem(nome) {
  itens.push({ id: proximoId++, nome: nome });
}

// ===== READ =====
function listarItens() {
  lista.innerHTML = "";

  if (itens.length === 0) {
    const linha = document.createElement("tr");
    const celula = document.createElement("td");
    celula.colSpan = 3;
    celula.textContent = "Nenhum item cadastrado.";
    linha.appendChild(celula);
    lista.appendChild(linha);
    return;
  }

  itens.forEach(function (item) {
    const linha = document.createElement("tr");

    const tdId = document.createElement("td");
    tdId.textContent = item.id;

    const tdNome = document.createElement("td");
    tdNome.textContent = item.nome; // textContent evita injeção de HTML

    const tdAcoes = document.createElement("td");

    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", function () {
      iniciarEdicao(item.id);
    });

    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.textContent = "Excluir";
    btnExcluir.addEventListener("click", function () {
      excluirItem(item.id);
    });

    tdAcoes.append(btnEditar, " ", btnExcluir);
    linha.append(tdId, tdNome, tdAcoes);
    lista.appendChild(linha);
  });
}

// ===== UPDATE =====
function iniciarEdicao(id) {
  const item = itens.find(function (i) {
    return i.id === id;
  });
  if (!item) return;

  inputId.value = item.id;
  inputNome.value = item.nome;
  btnSalvar.textContent = "Salvar alteração";
  btnCancelar.hidden = false;
  inputNome.focus();
}

function atualizarItem(id, novoNome) {
  const item = itens.find(function (i) {
    return i.id === id;
  });
  if (item) item.nome = novoNome;
}

// ===== DELETE =====
function excluirItem(id) {
  const item = itens.find(function (i) {
    return i.id === id;
  });
  if (!item) return;

  if (confirm('Excluir o item "' + item.nome + '"?')) {
    itens = itens.filter(function (i) {
      return i.id !== id;
    });
    mostrarMensagem("Item excluído.");
    listarItens();
  }
}

// ===== Auxiliares =====
function limparFormulario() {
  form.reset();
  inputId.value = "";
  btnSalvar.textContent = "Adicionar";
  btnCancelar.hidden = true;
}

function mostrarMensagem(texto) {
  mensagem.textContent = texto;
}

// ===== Eventos =====
form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = inputNome.value.trim();
  if (nome === "") {
    mostrarMensagem("Digite um nome válido.");
    return;
  }

  if (inputId.value === "") {
    criarItem(nome);
    mostrarMensagem("Item adicionado.");
  } else {
    atualizarItem(Number(inputId.value), nome);
    mostrarMensagem("Item atualizado.");
  }

  limparFormulario();
  listarItens();
});

btnCancelar.addEventListener("click", function () {
  limparFormulario();
  mostrarMensagem("Edição cancelada.");
});

// ===== Início =====
listarItens();