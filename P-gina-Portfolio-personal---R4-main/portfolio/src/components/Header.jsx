import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/header.css";

export default function Header({ onLogout, role }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleExit = () => {
    setMenuOpen(false);
    onLogout && onLogout();
  };

  const menuItems = [
    { name: "Sobre mí", href: "#about" },
    { name: "Habilidades", href: "#skills" },
    { name: "Experiencia", href: "#experience" },
    { name: "Proyectos", href: "#projects" },
    { name: "Contactar", href: "#contact" },
  ];

  return (
    <header className="header">
      <div className="logo">Mi Portfolio</div>

      {/* Botón hamburguesa */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={toggleMenu}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* Menú desplegable (solo aparece al abrir el menú) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="nav-mobile"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="nav-link-mobile"
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}

            {role === "admin" ? (
              <button className="logout-btn" onClick={handleExit}>
                Cerrar sesión
              </button>
            ) : (
              <button className="back-btn" onClick={handleExit}>
                Volver atrás
              </button>
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
