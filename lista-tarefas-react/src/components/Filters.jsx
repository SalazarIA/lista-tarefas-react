export default function Filters({ filtro, setFiltro }) {
  return (
    <div className="filtros">
      <button
        className={filtro === "todas" ? "ativo" : ""}
        onClick={() => setFiltro("todas")}
      >
        Todas
      </button>

      <button
        className={filtro === "pendentes" ? "ativo" : ""}
        onClick={() => setFiltro("pendentes")}
      >
        Pendentes
      </button>

      <button
        className={filtro === "concluidas" ? "ativo" : ""}
        onClick={() => setFiltro("concluidas")}
      >
        Concluídas
      </button>
    </div>
  );
}