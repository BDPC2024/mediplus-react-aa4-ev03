export default function NotificationList({ items }) {
  return (
    <article className="card card--notifications">
      <div className="section-heading section-heading--stacked">
        <div>
          <p className="eyebrow">Alertas</p>
          <h2>Notificaciones recientes</h2>
        </div>
        <p>Este componente resume mensajes rapidos del sistema sin saturar la pantalla principal.</p>
      </div>

      <ul className="notification-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
