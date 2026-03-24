export default function Header({ pendentes, concluidas }) {
  return (
    <div className="header">
      <h1>📋 Lista de Tarefas</h1>
      <p className="contador">
        {pendentes} pendente(s) • {concluidas} concluída(s)
      </p>
    </div>
  );
}