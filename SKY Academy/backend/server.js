import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { query } from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "*" }));
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ status: "Skyline Academy API running" });
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

const listResources = async (table, res) => {
  const result = await query(`SELECT * FROM ${table} ORDER BY created_at DESC`);
  res.json(result.rows);
};

const createResource = async (table, payload, res) => {
  const keys = Object.keys(payload);
  const values = Object.values(payload);
  const placeholders = keys.map((_, index) => `$${index + 1}`).join(", ");
  const result = await query(
    `INSERT INTO ${table} (${keys.join(", ")}) VALUES (${placeholders}) RETURNING *`,
    values
  );
  res.status(201).json(result.rows[0]);
};

const updateResource = async (table, id, payload, res) => {
  const keys = Object.keys(payload);
  const values = Object.values(payload);
  const setClause = keys.map((key, index) => `${key} = $${index + 1}`).join(", ");
  const result = await query(
    `UPDATE ${table} SET ${setClause} WHERE id = $${keys.length + 1} RETURNING *`,
    [...values, id]
  );
  res.json(result.rows[0]);
};

const deleteResource = async (table, id, res) => {
  await query(`DELETE FROM ${table} WHERE id = $1`, [id]);
  res.status(204).send();
};

app.get("/api/courses", async (_req, res) => {
  await listResources("courses", res);
});

app.post("/api/courses", async (req, res) => {
  await createResource("courses", req.body, res);
});

app.put("/api/courses/:id", async (req, res) => {
  await updateResource("courses", req.params.id, req.body, res);
});

app.delete("/api/courses/:id", async (req, res) => {
  await deleteResource("courses", req.params.id, res);
});

app.get("/api/tasks", async (_req, res) => {
  await listResources("tasks", res);
});

app.post("/api/tasks", async (req, res) => {
  await createResource("tasks", req.body, res);
});

app.put("/api/tasks/:id", async (req, res) => {
  await updateResource("tasks", req.params.id, req.body, res);
});

app.delete("/api/tasks/:id", async (req, res) => {
  await deleteResource("tasks", req.params.id, res);
});

app.get("/api/textbooks", async (_req, res) => {
  await listResources("textbooks", res);
});

app.post("/api/textbooks", async (req, res) => {
  await createResource("textbooks", req.body, res);
});

app.put("/api/textbooks/:id", async (req, res) => {
  await updateResource("textbooks", req.params.id, req.body, res);
});

app.delete("/api/textbooks/:id", async (req, res) => {
  await deleteResource("textbooks", req.params.id, res);
});

app.get("/api/resources", async (_req, res) => {
  await listResources("resources", res);
});

app.post("/api/resources", async (req, res) => {
  await createResource("resources", req.body, res);
});

app.put("/api/resources/:id", async (req, res) => {
  await updateResource("resources", req.params.id, req.body, res);
});

app.delete("/api/resources/:id", async (req, res) => {
  await deleteResource("resources", req.params.id, res);
});

app.get("/api/users", async (_req, res) => {
  await listResources("users", res);
});

app.post("/api/users", async (req, res) => {
  await createResource("users", req.body, res);
});

app.put("/api/users/:id", async (req, res) => {
  await updateResource("users", req.params.id, req.body, res);
});

app.delete("/api/users/:id", async (req, res) => {
  await deleteResource("users", req.params.id, res);
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.listen(PORT, () => {
  console.log(`Skyline Academy API running on port ${PORT}`);
});
