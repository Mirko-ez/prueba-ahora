import express from "express";
import { connection } from "../db.js";
const router = express.Router();

// GET /api/skills
router.get("/", (req, res) => {
  connection.query("SELECT * FROM skills ORDER BY id ASC", (err, rows) => {
    if (err) return res.status(500).json({ message: "Error en DB" });
    res.json(rows);
  });
});

// POST /api/skills  { name }
router.post("/", (req, res) => {
  const { name } = req.body;
  connection.query("INSERT INTO skills (name) VALUES (?)", [name], (err, r) => {
    if (err) return res.status(500).json({ message: "Error al insertar" });
    res.json({ message: "Skill agregada", id: r.insertId });
  });
});

// DELETE /api/skills/:id
router.delete("/:id", (req, res) => {
  connection.query("DELETE FROM skills WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error al eliminar" });
    res.json({ message: "Skill eliminada" });
  });
});

export default router;
