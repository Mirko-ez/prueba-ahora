import express from "express";
import { connection } from "../db.js";

const router = express.Router();

// 🔹 Obtener texto del "Sobre mí"
router.get("/", (req, res) => {
  connection.query("SELECT content FROM about LIMIT 1", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length > 0) return res.json({ content: results[0].content });
    return res.json({ content: "" });
  });
});

// 🔹 Actualizar texto del "Sobre mí"
router.post("/", (req, res) => {
  const { content } = req.body;
  connection.query("UPDATE about SET content = ? WHERE id = 1", [content], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ success: true });
  });
});

export default router;
