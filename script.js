let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let filtro = "todas";

const input = document.getElementById("tarefa");
const pendentes = document.getElementById("pendentes");
const concluidas = document.getElementById("concluidas");
const contador = document.getElementById("contador");

/* TEMA */
if (localStorage.getItem("tema") === "light") {
  document.body.classList.add("light");
}

function toggleTema() {
  document.body.classList.toggle("light");
  localStorage.setItem("tema", document.body.classList.contains("light") ? "light" : "dark");
}

renderizar();

/* ADICIONAR */
function adicionarTarefa() {
  const texto = input.value.trim();
  if (!texto) return;

  tarefas.push({
    id: Date.now(),
    texto,
    concluida: false
  });

  salvar();
  renderizar();
  input.value = "";
}

/* FILTRO */
function mudarFiltro(novoFiltro) {
  filtro = novoFiltro;

  document.querySelectorAll(".filtros button").forEach(btn => {
    btn.classList.remove("ativo");
  });

  document.getElementById(`btn-${novoFiltro}`).classList.add("ativo");

  renderizar();
}

/* RENDER */
function renderizar() {
  pendentes.innerHTML = "";
  concluidas.innerHTML = "";

  let pendentesCount = 0;
  let concluidasCount = 0;

  tarefas.forEach(tarefa => {

    const li = document.createElement("li");
    li.draggable = true;
    li.dataset.id = tarefa.id;

    li.addEventListener("dragstart", () => li.classList.add("dragging"));
    li.addEventListener("dragend", () => {
      li.classList.remove("dragging");
      salvar();
    });

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.concluida;

    checkbox.onchange = () => {
      tarefa.concluida = checkbox.checked;
      salvar();
      renderizar();
    };

    const span = document.createElement("span");
    span.innerText = tarefa.texto;

    if (tarefa.concluida) {
      span.classList.add("concluida");
      concluidasCount++;
    } else {
      pendentesCount++;
    }

    const btn = document.createElement("button");
    btn.innerText = "✕";

    btn.onclick = () => {
      tarefas = tarefas.filter(t => t.id !== tarefa.id);
      salvar();
      renderizar();
    };

    li.append(checkbox, span, btn);

    tarefa.concluida
      ? concluidas.appendChild(li)
      : pendentes.appendChild(li);
  });

  contador.innerText = `${pendentesCount} pendente(s) • ${concluidasCount} concluída(s)`;
}

/* DROP */
[pendentes, concluidas].forEach(lista => {
  lista.addEventListener("dragover", e => {
    e.preventDefault();
    const dragging = document.querySelector(".dragging");
    lista.appendChild(dragging);
  });

  lista.addEventListener("drop", atualizarOrdem);
});

/* ORDEM */
function atualizarOrdem() {
  const novos = [];

  document.querySelectorAll("li").forEach(li => {
    const id = Number(li.dataset.id);
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) novos.push(tarefa);
  });

  tarefas = novos;
  salvar();
}

/* SALVAR */
function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

/* ENTER */
input.addEventListener("keypress", e => {
  if (e.key === "Enter") adicionarTarefa();
});

/* LIMPAR */
function limparConcluidas() {
  tarefas = tarefas.filter(t => !t.concluida);
  salvar();
  renderizar();
}