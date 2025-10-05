import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../styles/contact.css";

export default function Contact({ role }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🔹 Datos de contacto (desde DB)
  const [contactInfo, setContactInfo] = useState({ email: "", phone: "" });
  const [editing, setEditing] = useState(false);
  const [tempInfo, setTempInfo] = useState({ email: "", phone: "" });

  // 🔹 Cargar datos de contacto desde backend
  useEffect(() => {
    fetch("http://localhost:3001/api/contact")
      .then((res) => res.json())
      .then((data) => {
        if (data?.email) setContactInfo(data);
      })
      .catch((err) => console.error("Error cargando contacto:", err));
  }, []);

  // 🔹 Guardar cambios (solo admin)
  const handleSave = async () => {
    await fetch("http://localhost:3001/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tempInfo),
    });
    setContactInfo(tempInfo);
    setEditing(false);
  };

  // 🔹 Formulario de mensajes (público)
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const validate = () => {
    if (formData.name.length < 3) return "Inválido";
    if (formData.email.length < 3 || !formData.email.includes("@gmail.com"))
      return "Inválido";
    if (formData.message.length < 5) return "Inválido";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setSuccess("");
    } else {
      setError("");
      setSuccess("¡Gracias por contactarnos!");
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="contact-section"
    >
      <motion.h2 whileHover={{ scale: 1.05 }}>Contactar</motion.h2>

      {/* 🔹 Sección de información (solo visible si existe algo) */}
      <div className="contact-info">
        {!editing ? (
          <>
            <p>
              <strong>Email:</strong>{" "}
              {contactInfo.email || "No disponible"}
            </p>
            <p>
              <strong>Teléfono:</strong>{" "}
              {contactInfo.phone || "No disponible"}
            </p>
          </>
        ) : (
          <div className="edit-contact-fields">
            <input
              type="email"
              value={tempInfo.email}
              onChange={(e) =>
                setTempInfo({ ...tempInfo, email: e.target.value })
              }
              placeholder="Nuevo email"
            />
            <input
              type="text"
              value={tempInfo.phone}
              onChange={(e) =>
                setTempInfo({ ...tempInfo, phone: e.target.value })
              }
              placeholder="Nuevo teléfono"
            />
          </div>
        )}

        {/* 🔹 Botones solo si es admin */}
        {role === "admin" && (
          <div className="contact-buttons">
            {!editing ? (
              <button
                className="edit-btn"
                onClick={() => {
                  setEditing(true);
                  setTempInfo(contactInfo);
                }}
              >
                ✏️ Editar
              </button>
            ) : (
              <>
                <button className="save-btn" onClick={handleSave}>
                  💾 Guardar
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => setEditing(false)}
                >
                  ❌ Cancelar
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* 🔹 Formulario normal (espectador y admin) */}
      <motion.button
        className="show-form-btn"
        onClick={() => setShowForm(!showForm)}
        whileHover={{ scale: 1.05 }}
      >
        {showForm ? "Cerrar formulario" : "Presione aquí"}
      </motion.button>

      {showForm && (
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <input
            type="text"
            name="name"
            placeholder="Nombre"
            value={formData.name}
            onChange={handleChange}
            className={error && formData.name.length < 3 ? "invalid" : ""}
          />
          <input
            type="email"
            name="email"
            placeholder="Email (@gmail.com)"
            value={formData.email}
            onChange={handleChange}
            className={
              error &&
              (formData.email.length < 3 ||
                !formData.email.includes("@gmail.com"))
                ? "invalid"
                : ""
            }
          />
          <textarea
            name="message"
            placeholder="Tu mensaje"
            value={formData.message}
            onChange={handleChange}
            className={error && formData.message.length < 5 ? "invalid" : ""}
          ></textarea>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <button type="submit">Enviar</button>
        </motion.form>
      )}
    </motion.section>
  );
}
