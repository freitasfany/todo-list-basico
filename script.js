let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let filtroAtual = "todas";
const filtros = ["todas", "concluidos", "pendentes"];

//PEGAR OS ELEMENTOS DO HTML
const formulario = document.querySelector("form");
const inputTarefa = document.getElementById("nova-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");
const linksFiltros = document.querySelectorAll("nav a");

//salvar local storage
function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

//criar um item da lista
function criarItem(tarefa) {
  const li = document.createElement("li");
  const label = document.createElement("label");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = tarefa.concluida;

  const span = document.createElement("span");
  span.textContent = tarefa.texto;

  const botaoExcluir = document.createElement("button");
  botaoExcluir.type = "button";
  botaoExcluir.className = "excluir";
  botaoExcluir.textContent = "Excluir";

  // Marcou ou desmarcou a caixinha
  checkbox.addEventListener("change", function () {
    tarefa.concluida = checkbox.checked;
    salvar();
    mostrar();
  });

  // Clicou em Excluir
  botaoExcluir.addEventListener("click", function () {
    tarefas = tarefas.filter(function (t) {
      return t.id !== tarefa.id;
    });
    salvar();
    mostrar();
  });

  label.appendChild(checkbox);
  label.appendChild(span);
  label.appendChild(botaoExcluir);
  li.appendChild(label);

  return li;
}

//mostrar a lista na tela
function mostrar() {
  listaTarefas.innerHTML = "";

  const visiveis = tarefas.filter(function (tarefa) {
    if (filtroAtual === "concluidos") return tarefa.concluida;
    if (filtroAtual === "pendentes") return !tarefa.concluida;
    return true; // "todas"
  });

  visiveis.forEach(function (tarefa) {
    listaTarefas.appendChild(criarItem(tarefa));
  });
}

//adicionar item lista
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  const texto = inputTarefa.value.trim();
  if (texto === "") return; // não adiciona tarefa vazia

  tarefas.push({
    id: Date.now(), // número único (hora atual em milissegundos)
    texto: texto,
    concluida: false
  });

  salvar();
  mostrar();

  inputTarefa.value = ""; // limpa o campo
  inputTarefa.focus();    // deixa o cursor pronto pra próxima
});

//filtro
function atualizarFiltros() {
  linksFiltros.forEach(function (link, indice) {
    // coloca a classe "ativo" só no link do filtro atual
    link.classList.toggle("ativo", filtros[indice] === filtroAtual);
  });
}

linksFiltros.forEach(function (link, indice) {
  link.addEventListener("click", function (evento) {
    evento.preventDefault(); // o href="#" não deve rolar a página
    filtroAtual = filtros[indice];
    atualizarFiltros();
    mostrar();
  });
});


//ao abrir
atualizarFiltros();
mostrar();