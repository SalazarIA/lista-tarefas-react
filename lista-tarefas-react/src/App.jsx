import { useState, useEffect } from "react";
import TaskItem from "./components/TaskItem";
import TaskInput from "./components/TaskInput";
import Filters from "./components/Filters";
import Header from "./components/Header";

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState("");
  const [filtro, setFiltro] = useState("todas");
  const [dragId, setDragId] = useState(null);

  useEffect(() => {
    const salvas = JSON.parse(localStorage.getItem("tarefas")) || [];
    setTarefas(salvas);
  }, []);

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  }, [tarefas]);

  function adicionarTarefa() {
    if (!texto.trim()) return;

    setTarefas([
      ...tarefas,
      { id: Date.now(), texto, concluida: false }
    ]);

    setTexto("");
  }

  function toggleTarefa(id) {
    setTarefas(
      tarefas.map(t =>
        t.id === id ? { ...t, concluida: !t.concluida } : t
      )
    );
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter(t => t.id !== id));
  }

  function limparConcluidas() {
    setTarefas(tarefas.filter(t => !t.concluida));
  }

  /* DRAG */
  function handleDragStart(id) {
    setDragId(id);
  }

  function handleDrop(id) {
    if (dragId === id) return;

    const novos = [...tarefas];
    const dragIndex = novos.findIndex(t => t.id === dragId);
    const dropIndex = novos.findIndex(t => t.id === id);

    const [removido] = novos.splice(dragIndex, 1);
    novos.splice(dropIndex, 0, removido);

    setTarefas(novos);
  }

  const tarefasFiltradas = tarefas.filter(t => {
    if (filtro === "pendentes") return !t.concluida;
    if (filtro === "concluidas") return t.concluida;
    return true;
  });

  const pendentes = tarefas.filter(t => !t.concluida).length;
  const concluidas = tarefas.filter(t => t.concluida).length;

  return (
    <div className="app">

      <Header pendentes={pendentes} concluidas={concluidas} />

      <TaskInput
        texto={texto}
        setTexto={setTexto}
        adicionar={adicionarTarefa}
      />

      <Filters filtro={filtro} setFiltro={setFiltro} />

      <ul>
        {tarefasFiltradas.map(t => (
          <TaskItem
            key={t.id}
            tarefa={t}
            toggle={toggleTarefa}
            remover={removerTarefa}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
          />
        ))}
      </ul>

      <button className="limpar" onClick={limparConcluidas}>
        Limpar concluídas
      </button>
    </div>
  );
}