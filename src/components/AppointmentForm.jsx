import { useState } from "react";

const doctorsByService = {
  "Medicina General": ["LINA MARTINEZ", "SERGIO RIOS"],
  "Medicina Interna": ["ELBERTH BLANCO"],
  Odontologia: ["LAURA MENDEZ"],
};

const initialState = {
  nombre: "",
  correo: "",
  documento: "",
  fecha: "",
  hora: "",
  servicio: "Medicina General",
  medico: "LINA MARTINEZ",
};

export default function AppointmentForm({ onSubmit }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  const doctorOptions = doctorsByService[form.servicio] ?? [];

  function updateField(field, value) {
    setForm((current) => {
      const next = { ...current, [field]: value };

      // Cuando cambia el servicio sincronizo el medico para no dejar una combinacion invalida.
      if (field === "servicio") {
        const nextDoctors = doctorsByService[value] ?? [];
        next.medico = nextDoctors[0] ?? "";
      }

      return next;
    });
  }

  function validateForm() {
    const nextErrors = {};

    if (!form.nombre.trim()) nextErrors.nombre = "Escribe el nombre del paciente.";
    if (!/^[A-ZÁÉÍÓÚÑ ]+$/i.test(form.nombre.trim())) nextErrors.nombre = "El nombre solo debe contener letras.";
    if (!/^\S+@\S+\.\S+$/.test(form.correo)) nextErrors.correo = "El correo no tiene un formato valido.";
    if (!/^\d{6,12}$/.test(form.documento)) nextErrors.documento = "El documento debe tener entre 6 y 12 numeros.";
    if (!form.fecha) nextErrors.fecha = "Selecciona una fecha de cita.";
    if (!form.hora) nextErrors.hora = "Selecciona una hora de cita.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit(form);
    setForm(initialState);
    setErrors({});
  }

  return (
    <section className="card form-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Formulario React</p>
          <h2>Registro de cita</h2>
        </div>
        <img src="/assets/images/doctor-2.jpg" alt="Medico de apoyo" className="form-card__image" />
      </div>

      <form className="appointment-form" onSubmit={handleSubmit}>
        <label>
          Nombre completo
          <input
            type="text"
            value={form.nombre}
            onChange={(event) => updateField("nombre", event.target.value.toUpperCase())}
            placeholder="BRAYAN DAVID PRECIADO"
          />
          {errors.nombre && <small>{errors.nombre}</small>}
        </label>

        <label>
          Correo electronico
          <input
            type="email"
            value={form.correo}
            onChange={(event) => updateField("correo", event.target.value.trim())}
            placeholder="correo@mediplus.com"
          />
          {errors.correo && <small>{errors.correo}</small>}
        </label>

        <label>
          Documento
          <input
            type="text"
            value={form.documento}
            onChange={(event) => updateField("documento", event.target.value.replace(/\D/g, ""))}
            placeholder="1030060133"
          />
          {errors.documento && <small>{errors.documento}</small>}
        </label>

        <label>
          Fecha
          <input type="date" value={form.fecha} onChange={(event) => updateField("fecha", event.target.value)} />
          {errors.fecha && <small>{errors.fecha}</small>}
        </label>

        <label>
          Hora
          <input type="time" value={form.hora} onChange={(event) => updateField("hora", event.target.value)} />
          {errors.hora && <small>{errors.hora}</small>}
        </label>

        <label>
          Servicio
          <select value={form.servicio} onChange={(event) => updateField("servicio", event.target.value)}>
            {Object.keys(doctorsByService).map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>

        <label>
          Medico
          <select value={form.medico} onChange={(event) => updateField("medico", event.target.value)}>
            {doctorOptions.map((doctor) => (
              <option key={doctor} value={doctor}>
                {doctor}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" className="primary-button">
          Guardar cita
        </button>
      </form>
    </section>
  );
}
