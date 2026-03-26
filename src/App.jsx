import { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import MetricCard from "./components/MetricCard.jsx";
import AppointmentForm from "./components/AppointmentForm.jsx";
import AppointmentTable from "./components/AppointmentTable.jsx";
import NotificationList from "./components/NotificationList.jsx";

const initialAppointments = [
  {
    id: "CITA-ABC000001",
    servicio: "Medicina Interna",
    fecha: "2026-03-27",
    hora: "11:29",
    medico: "ELBERTH BLANCO",
    estado: "Reagendada",
  },
  {
    id: "CITA-ABC000002",
    servicio: "Medicina General",
    fecha: "2026-03-30",
    hora: "09:15",
    medico: "LINA MARTINEZ",
    estado: "Agendada",
  },
];

const initialNotifications = [
  "Tienes una cita confirmada para el 27 de marzo de 2026.",
  "Tu ultimo resultado de laboratorio ya esta disponible en la plataforma.",
  "Recuerda mantener tus datos de contacto actualizados.",
];

export default function App() {
  const [activeView, setActiveView] = useState("inicio");
  const [appointments, setAppointments] = useState(initialAppointments);
  const [notifications] = useState(initialNotifications);
  const [banner, setBanner] = useState({ type: "info", message: "Bienvenido al modulo React de MediPlus." });

  const metrics = useMemo(() => {
    const agendadas = appointments.filter((item) => item.estado === "Agendada").length;
    const reagendadas = appointments.filter((item) => item.estado === "Reagendada").length;

    return [
      { title: "Citas activas", value: appointments.length, helper: "Seguimiento del paciente" },
      { title: "Agendadas", value: agendadas, helper: "Listas para atencion" },
      { title: "Reagendadas", value: reagendadas, helper: "Pendientes de confirmacion" },
    ];
  }, [appointments]);

  // Este bloque conserva el alta de citas dentro del estado local para mostrar que el modulo responde sin backend.
  function handleCreateAppointment(formData) {
    const nextId = `CITA-ABC${String(appointments.length + 1).padStart(6, "0")}`;

    const newAppointment = {
      id: nextId,
      servicio: formData.servicio,
      fecha: formData.fecha,
      hora: formData.hora,
      medico: formData.medico,
      estado: "Agendada",
    };

    setAppointments((current) => [newAppointment, ...current]);
    setBanner({
      type: "success",
      message: `La cita ${nextId} quedo registrada para ${formData.nombre}.`,
    });
    setActiveView("citas");
  }

  return (
    <div className="app-shell">
      <Sidebar activeView={activeView} onChange={setActiveView} />

      <div className="main-shell">
        <Header activeView={activeView} />

        <main className="content-shell">
          <section className={`banner banner--${banner.type}`}>
            <strong>MediPlus:</strong> {banner.message}
          </section>

          <section className="metrics-grid">
            {metrics.map((metric) => (
              <MetricCard key={metric.title} {...metric} />
            ))}
          </section>

          {activeView === "inicio" && (
            <section className="panel-grid">
              <article className="card card--hero">
                <div>
                  <p className="eyebrow">Panel React</p>
                  <h2>Modulo frontend de citas para MediPlus</h2>
                  <p>
                    Esta vista resume un flujo de paciente usando componentes reutilizables,
                    validaciones de formulario y tabla de seguimiento.
                  </p>
                </div>
                <img src="/assets/images/doctor-1.jpg" alt="Doctora MediPlus" className="hero-image" />
              </article>

              <NotificationList items={notifications} />
            </section>
          )}

          {activeView === "agendar" && <AppointmentForm onSubmit={handleCreateAppointment} />}

          {activeView === "citas" && (
            <AppointmentTable
              appointments={appointments}
              onOpenDetail={(appointment) => {
                setBanner({
                  type: "info",
                  message: `Consulta activa para ${appointment.id} con ${appointment.medico}.`,
                });
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}
