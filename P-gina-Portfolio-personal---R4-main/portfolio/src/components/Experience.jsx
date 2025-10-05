import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../styles/experience.css";

export default function Experience({ role }) {
  const [experiences, setExperiences] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [temp, setTemp] = useState("");
  const [newExp, setNewExp] = useState("");

  // 🔹 Cargar experiencias desde backend
  useEffect(() => {
    fetch("http://localhost:3001/api/experience")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setExperiences(data.map((e) => e.description));
        else if (data.description) setExperiences([data.description]);
      })
      .catch((err) => console.error("Error cargando experiencia:", err));
  }, []);

  // 🔹 Guardar edición de una experiencia
  const handleSave = async (index) => {
    const updated = [...experiences];
    updated[index] = temp;
    setExperiences(updated);
    setEditingIndex(null);

    await fetch("http://localhost:3001/api/experience", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: updated.join("\n") }),
    });
  };

  // 🔹 Eliminar una experiencia
  const handleDelete = async (index) => {
    const updated = experiences.filter((_, i) => i !== index);
    setExperiences(updated);

    await fetch("http://localhost:3001/api/experience", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: updated.join("\n") }),
    });
  };

  // 🔹 Agregar nueva experiencia
  const handleAdd = async () => {
    if (newExp.trim().length > 2) {
      const updated = [...experiences, newExp.trim()];
      setExperiences(updated);
      setNewExp("");

      await fetch("http://localhost:3001/api/experience", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: updated.join("\n") }),
      });
    }
  };

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="experience-section"
    >
      <h2>Experiencia</h2>

      <ul className="experience-list">
        {experiences.length > 0 ? (
          experiences.map((exp, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="experience-item"
            >
              {editingIndex === index ? (
                <>
                  <input
                    type="text"
                    className="experience-input-edit"
                    value={temp}
                    onChange={(e) => setTemp(e.target.value)}
                  />
                  <button className="save-btn" onClick={() => handleSave(index)}>
                    💾 Guardar
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => setEditingIndex(null)}
                  >
                    ❌ Cancelar
                  </button>
                </>
              ) : (
                <>
                  <span>{exp}</span>
                  {role === "admin" && (
                    <div className="exp-buttons-inline">
                      <button
                        className="edit-btn"
                        onClick={() => {
                          setEditingIndex(index);
                          setTemp(exp);
                        }}
                      >
                        ✏️ Editar
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(index)}
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  )}
                </>
              )}
            </motion.li>
          ))
        ) : (
          <p>No hay experiencia registrada.</p>
        )}
      </ul>

      {/* 🔹 Agregar nueva experiencia */}
      {role === "admin" && (
        <div className="add-experience-container">
          <input
            type="text"
            className="experience-input"
            placeholder="Nueva experiencia..."
            value={newExp}
            onChange={(e) => setNewExp(e.target.value)}
          />
          <button className="add-exp-btn" onClick={handleAdd}>
            ➕ Agregar
          </button>
        </div>
      )}
    </motion.section>
  );
}
