import express from "express";
import cors from "cors";
import { connection } from "./db.js";

import authRoutes from "./routes/auth.js";
import aboutRoutes from "./routes/about.js";
import skillsRoutes from "./routes/skills.js";
import experienceRoutes from "./routes/experience.js";
import projectsRoutes from "./routes/projects.js";
import contactRoutes from "./routes/contact.js";

const app = express();

// Si querés cerrar CORS al front:
// app.use(cors({ origin: "http://localhost:5173" }));
app.use(cors()); // abierto (más simple para pruebas)
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/skills", skillsRoutes);
app.use("/api/experience", experienceRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/contact", contactRoutes);

// Endpoint de prueba rápido
app.get("/api/ping", (req, res) => res.json({ ok: true }));

app.listen(3001, () => {
  console.log("🚀 Backend en http://localhost:3001");
});
