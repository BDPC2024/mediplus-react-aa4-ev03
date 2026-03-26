const titles = {
  inicio: "Resumen del modulo React",
  agendar: "Agendar cita en React",
  citas: "Listado de citas activas",
};

export default function Header({ activeView }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">MediPlus React JS</p>
        <h1>{titles[activeView] ?? "Panel"}</h1>
      </div>

      <div className="topbar__user">
        <img src="/assets/images/logo-mediplus.png" alt="Logo MediPlus" className="topbar__logo" />
        <div>
          <strong>Paciente demo</strong>
          <p>Frontend modular con React</p>
        </div>
      </div>
    </header>
  );
}
