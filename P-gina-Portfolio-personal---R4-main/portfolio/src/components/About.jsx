import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import miFoto from "../assets/mi-foto.jpg";
import "../styles/about.css";

export default function About({ role }) {
  const [content, setContent] = useState(""); // texto actual del backend
  const [editing, setEditing] = useState(false); // modo edición
  const [temp, setTemp] = useState(""); // texto temporal mientras se edita

  // 🔹 Cargar texto desde el backend
  useEffect(() => {
    fetch("http://localhost:3001/api/about")
      .then((res) => res.json())
      .then((data) => {
        if (data?.content) setContent(data.content);
      })
      .catch((err) => console.error("Error cargando About:", err));
  }, []);

  // 🔹 Guardar cambios en el backend
  const handleSave = async () => {
    await fetch("http://localhost:3001/api/about", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: temp }),
    });
    setContent(temp);
    setEditing(false);
  };

  // 🔹 Eliminar contenido (vaciar texto)
  const handleDelete = async () => {
    await fetch("http://localhost:3001/api/about", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: "" }),
    });
    setContent("");
  };

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="about-section"
    >
      <motion.img
        src={miFoto}
        alt="Mi Foto"
        className="about-photo"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: false }}
        transition={{ type: "spring", stiffness: 120, duration: 0.8 }}
        whileHover={{ scale: 1.1 }}
      />

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8 }}
      >
        Sobre mí
      </motion.h2>

      {/* Texto o edición */}
      {!editing ? (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {content || "Sin contenido aún..."}
        </motion.p>
      ) : (
        <textarea
          className="about-textarea"
          value={temp}
          onChange={(e) => setTemp(e.target.value)}
          rows="4"
        />
      )}

      {/* Botones solo si sos admin */}
      {role === "admin" && (
        <div className="about-buttons">
          {!editing ? (
            <>
              <button
                className="edit-btn"
                onClick={() => {
                  setEditing(true);
                  setTemp(content);
                }}
              >
                ✏️ Editar
              </button>
              <button className="delete-btn" onClick={handleDelete}>
                🗑️ Eliminar
              </button>
            </>
          ) : (
            <>
              <button className="save-btn" onClick={handleSave}>
                💾 Guardar
              </button>
              <button className="cancel-btn" onClick={() => setEditing(false)}>
                ❌ Cancelar
              </button>
            </>
          )}
        </div>
      )}
    </motion.section>
  );
}
