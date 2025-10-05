import express from "express";
import { connection } from "../db.js";
const router = express.Router();

// GET /api/projects
router.get("/", (req, res) => {
  connection.query("SELECT * FROM projects ORDER BY id ASC", (err, rows) => {
    if (err) return res.status(500).json({ message: "Error en DB" });
    res.json(rows);
  });
});

// POST /api/projects  { title, link }
router.post("/", (req, res) => {
  const { title, link } = req.body;
  connection.query("INSERT INTO projects (title, link) VALUES (?,?)", [title, link], (err, r) => {
    if (err) return res.status(500).json({ message: "Error al insertar" });
    res.json({ message: "Proyecto agregado", id: r.insertId });
  });
});

// DELETE /api/projects/:id
router.delete("/:id", (req, res) => {
  connection.query("DELETE FROM projects WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error al eliminar" });
    res.json({ message: "Proyecto eliminado" });
  });
});

export default router;
