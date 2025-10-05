import express from "express";
export const router = express.Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // 🔹 Login fijo para pruebas
  if (username === "admin" && password === "admin1234") {
    return res.json({ role: "admin" }); // ✅ Devuelve el rol correcto
  }

  // 🔹 Si no coincide, error
  return res.status(401).json({ message: "Credenciales inválidas" });
});

export default router;
