import { useState } from "react";

export default function TaskItem({
  tarefa,
  toggle,
  remover,
  onDragStart,
  onDrop
}) {
  const [removendo, setRemovendo] = useState(false);

  function handleRemove() {
    setRemovendo(true);
    setTimeout(() => remover(tarefa.id), 200);
  }

  return (
    <li
      draggable
      onDragStart={() => onDragStart(tarefa.id)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDrop(tarefa.id)}
      className={removendo ? "removendo" : "novo"}
    >
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => toggle(tarefa.id)}
      />

      <span className={tarefa.concluida ? "concluida" : ""}>
        {tarefa.texto}
      </span>

      <button onClick={handleRemove}>✕</button>
    </li>
  );
}