import express from "express";
import { connection } from "../db.js";
const router = express.Router();

// GET /api/contact
router.get("/", (req, res) => {
  connection.query("SELECT * FROM contact LIMIT 1", (err, rows) => {
    if (err) return res.status(500).json({ message: "Error en DB" });
    res.json(rows[0] || { email: "", phone: "" });
  });
});

// POST /api/contact  { email, phone }
router.post("/", (req, res) => {
  const { email, phone } = req.body;
  connection.query("UPDATE contact SET email=?, phone=? WHERE id=1", [email, phone], (err) => {
    if (err) return res.status(500).json({ message: "Error al actualizar" });
    res.json({ message: "Contacto actualizado" });
  });
});

export default router;
