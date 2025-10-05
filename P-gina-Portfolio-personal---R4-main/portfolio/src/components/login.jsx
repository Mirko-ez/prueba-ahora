import { useState } from "react";
import "../styles/login.css";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // 🔹 Login de admin conectado al backend
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok && data.role) {
        // ✅ Pasamos directamente el rol al App.jsx
        onLogin(data.role);
      } else {
        setError(data.message || "Credenciales inválidas");
      }
    } catch (err) {
      setError("Error al conectar con el servidor");
    }
  };

  // 🔹 Entrar como espectador (sin base de datos)
  const handleViewerLogin = () => {
    setError("");
    onLogin("viewer");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Iniciar Sesión</h2>
        <p className="login-hint">Admin: admin / admin1234</p>

        <form onSubmit={handleAdminLogin}>
          <label>Usuario</label>
          <input
            type="text"
            placeholder="admin"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoFocus
          />

          <label>Contraseña</label>
          <input
            type="password"
            placeholder="admin1234"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <div className="login-buttons">
            <button type="submit" className="btn-primary">
              Entrar como admin
            </button>
            <button
              type="button"
              onClick={handleViewerLogin}
              className="btn-secondary"
            >
              Entrar como espectador
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
