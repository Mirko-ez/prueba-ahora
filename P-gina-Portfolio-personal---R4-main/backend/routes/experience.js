import express from "express";
import { connection } from "../db.js";
const router = express.Router();

// GET /api/experience
router.get("/", (req, res) => {
  connection.query("SELECT * FROM experience ORDER BY id ASC", (err, rows) => {
    if (err) return res.status(500).json({ message: "Error en DB" });
    res.json(rows);
  });
});

// POST /api/experience  { description }
router.post("/", (req, res) => {
  const { description } = req.body;
  // si solo usás 1 registro:
  connection.query("UPDATE experience SET description=? WHERE id=1", [description], (err) => {
    if (err) return res.status(500).json({ message: "Error al actualizar" });
    res.json({ message: "Experiencia actualizada" });
  });
});

export default router;
