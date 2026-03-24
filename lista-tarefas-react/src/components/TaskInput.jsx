export default function TaskInput({ texto, setTexto, adicionar }) {
  return (
    <div className="input-group">
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && adicionar()}
        placeholder="Digite uma tarefa..."
      />

      <button onClick={adicionar}>Adicionar</button>
    </div>
  );
}