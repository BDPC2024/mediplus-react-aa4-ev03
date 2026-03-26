const items = [
  { id: "inicio", label: "Inicio" },
  { id: "agendar", label: "Agendar cita" },
  { id: "citas", label: "Citas" },
];

export default function Sidebar({ activeView, onChange }) {
  return (
    <aside className="sidebar">
      <div className="brand-block">
        <img src="/assets/images/logo-mediplus.png" alt="Logo MediPlus" className="brand-block__logo" />
        <div>
          <h2>MediPlus</h2>
          <p>Componente React</p>
        </div>
      </div>

      <nav className="sidebar__nav">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === activeView ? "nav-button nav-button--active" : "nav-button"}
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
