function StatusBadge({ value }) {
  return <span className={value === "Agendada" ? "status-badge status-badge--ok" : "status-badge"}>{value}</span>;
}

export default function AppointmentTable({ appointments, onOpenDetail }) {
  return (
    <section className="card">
      <div className="section-heading section-heading--stacked">
        <div>
          <p className="eyebrow">Seguimiento</p>
          <h2>Citas activas</h2>
        </div>
        <p>La tabla mantiene acciones visibles, estados claros y lectura compacta para el usuario.</p>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Servicio</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Medico</th>
              <th>Estado</th>
              <th>Accion</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.id}</td>
                <td>{appointment.servicio}</td>
                <td>{appointment.fecha}</td>
                <td>{appointment.hora}</td>
                <td>{appointment.medico}</td>
                <td>
                  <StatusBadge value={appointment.estado} />
                </td>
                <td>
                  <button type="button" className="secondary-button" onClick={() => onOpenDetail(appointment)}>
                    Ver detalle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
