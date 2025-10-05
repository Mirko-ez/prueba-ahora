import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../styles/projects.css";

export default function Projects({ role }) {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({ title: "", description: "", link: "" });
  const [editingId, setEditingId] = useState(null);
  const [temp, setTemp] = useState({ title: "", description: "", link: "" });

  // 🔹 Cargar proyectos desde backend
  useEffect(() => {
    fetch("http://localhost:3001/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error("Error cargando proyectos:", err));
  }, []);

  // 🔹 Agregar proyecto nuevo (solo título y link son obligatorios)
  const handleAddProject = async () => {
    const { title, description, link } = newProject;
    if (!title.trim() || !link.trim()) return; // 🔹 descripción ya no es obligatoria

    const res = await fetch("http://localhost:3001/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProject),
    });

    if (res.ok) {
      const added = await res.json();
      setProjects([...projects, { id: added.id, title, description, link }]);
      setNewProject({ title: "", description: "", link: "" });
    }
  };

  // 🔹 Eliminar proyecto
  const handleDelete = async (id) => {
    await fetch(`http://localhost:3001/api/projects/${id}`, {
      method: "DELETE",
    });
    setProjects(projects.filter((p) => p.id !== id));
  };

  // 🔹 Guardar edición
  const handleSave = async (id) => {
    await fetch(`http://localhost:3001/api/projects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(temp),
    });
    setProjects(projects.map((p) => (p.id === id ? { ...p, ...temp } : p)));
    setEditingId(null);
  };

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="projects-section"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8 }}
      >
        Proyectos
      </motion.h2>

      {/* Formulario de agregar solo si sos admin */}
      {role === "admin" && (
        <div className="add-project-container">
          <input
            type="text"
            placeholder="Título del proyecto (obligatorio)"
            value={newProject.title}
            onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
            className="project-input"
          />
          <input
            type="text"
            placeholder="Descripción (opcional)"
            value={newProject.description}
            onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            className="project-input"
          />
          <input
            type="text"
            placeholder="Link del proyecto (obligatorio)"
            value={newProject.link}
            onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
            className="project-input"
          />
          <button onClick={handleAddProject} className="add-project-btn">
            ➕ Agregar
          </button>
        </div>
      )}

      {/* Lista de proyectos */}
      <div className="projects-grid">
        {projects.length > 0 ? (
          projects.map((project, index) => (
            <motion.div
              key={project.id || index}
              className="project-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
            >
              {editingId === project.id ? (
                <div className="project-edit-form">
                  <input
                    type="text"
                    value={temp.title}
                    onChange={(e) => setTemp({ ...temp, title: e.target.value })}
                    placeholder="Título"
                  />
                  <textarea
                    value={temp.description}
                    onChange={(e) => setTemp({ ...temp, description: e.target.value })}
                    placeholder="Descripción (opcional)"
                  />
                  <input
                    type="text"
                    value={temp.link}
                    onChange={(e) => setTemp({ ...temp, link: e.target.value })}
                    placeholder="Link"
                  />
                  <div className="project-buttons">
                    <button className="save-btn" onClick={() => handleSave(project.id)}>
                      💾 Guardar
                    </button>
                    <button className="cancel-btn" onClick={() => setEditingId(null)}>
                      ❌ Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3>{project.title}</h3>
                  {project.description && <p>{project.description}</p>} {/* 🔹 solo si hay descripción */}
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    Ver proyecto
                  </a>
                  {role === "admin" && (
                    <div className="project-buttons">
                      <button
                        className="edit-btn"
                        onClick={() => {
                          setEditingId(project.id);
                          setTemp(project);
                        }}
                      >
                        ✏️ Editar
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(project.id)}
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          ))
        ) : (
          <p>No hay proyectos disponibles.</p>
        )}
      </div>
    </motion.section>
  );
}
