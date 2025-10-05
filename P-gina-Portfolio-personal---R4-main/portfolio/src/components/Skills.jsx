import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../styles/skills.css";

export default function Skills({ role }) {
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState("");

  // 🔹 Cargar skills desde el backend
  useEffect(() => {
    fetch("http://localhost:3001/api/skills")
      .then((res) => res.json())
      .then((data) => setSkills(data))
      .catch((err) => console.error("Error al cargar skills:", err));
  }, []);

  // 🔹 Agregar una nueva skill
  const handleAddSkill = async () => {
    if (!newSkill.trim()) return;
    const res = await fetch("http://localhost:3001/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newSkill }),
    });
    if (res.ok) {
      setSkills([...skills, { name: newSkill }]);
      setNewSkill("");
    }
  };

  // 🔹 Eliminar una skill
  const handleDeleteSkill = async (id) => {
    await fetch(`http://localhost:3001/api/skills/${id}`, { method: "DELETE" });
    setSkills(skills.filter((s) => s.id !== id));
  };

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="skills-section"
    >
      <h2>Habilidades</h2>

      {/* Botón de agregar solo si es admin */}
      {role === "admin" && (
        <div className="add-skill-container">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            placeholder="Nueva habilidad..."
            className="skill-input"
          />
          <button onClick={handleAddSkill} className="add-skill-btn">
            ➕ Agregar
          </button>
        </div>
      )}

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="skill-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{
              scale: 1.1,
              y: -5,
              boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
            }}
          >
            {skill.name}

            {/* Botón de eliminar solo si es admin */}
            {role === "admin" && (
              <button
                className="delete-skill-btn"
                onClick={() => handleDeleteSkill(skill.id)}
              >
                🗑️
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
