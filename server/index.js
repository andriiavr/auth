import express from "express";
import { randomUUID } from "node:crypto";
import { readDb, saveDb } from "../db.js";
import {
  authenticate,
  createToken,
  hashPassword,
  publicUser,
  verifyPassword,
} from "../auth.js";

const PORT = process.env.PORT ?? 3001;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const app = express();
app.use(express.json());

// Невелика затримка, щоб на фронтенді було видно стан завантаження
app.use((req, res, next) => setTimeout(next, 300));

/* ---------- Users ---------- */

// POST /users/signup  body: { name, email, password }
app.post("/users/signup", async (req, res) => {
  const { name, email, password } = req.body ?? {};

  if (!name?.trim() || !EMAIL_RE.test(email ?? "") || !password) {
    return res
      .status(400)
      .json({ message: "Вкажіть ім’я, коректну пошту та пароль" });
  }
  if (password.length < 7) {
    return res
      .status(400)
      .json({ message: "Пароль має містити щонайменше 7 символів" });
  }

  const db = await readDb();
  const normalizedEmail = email.toLowerCase();

  if (db.users.some((u) => u.email === normalizedEmail)) {
    return res
      .status(409)
      .json({ message: "Користувач із такою поштою вже існує" });
  }

  const user = {
    id: randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    password: await hashPassword(password),
    token: createToken(),
  };
  db.users.push(user);
  await saveDb();

  res.status(201).json({ user: publicUser(user), token: user.token });
});

// POST /users/login  body: { email, password }
app.post("/users/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const db = await readDb();
  const user = db.users.find((u) => u.email === email?.toLowerCase());

  if (!user || !password || !(await verifyPassword(password, user.password))) {
    return res.status(400).json({ message: "Неправильна пошта або пароль" });
  }

  user.token = createToken();
  await saveDb();

  res.json({ user: publicUser(user), token: user.token });
});

// POST /users/logout  headers: Authorization: Bearer token
app.post("/users/logout", authenticate, async (req, res) => {
  req.user.token = null;
  await saveDb();
  res.status(204).end();
});

// GET /users/current  headers: Authorization: Bearer token
app.get("/users/current", authenticate, (req, res) => {
  res.json(publicUser(req.user));
});

/* ---------- Tasks (лише власні нотатки користувача) ---------- */

const publicTask = ({ id, description, completed }) => ({
  id,
  description,
  completed,
});

async function findOwnTask(req, res) {
  const db = await readDb();
  const task = db.tasks.find(
    (t) => t.id === req.params.id && t.owner === req.user.id,
  );
  if (!task) {
    res.status(404).json({ message: "Нотатку не знайдено" });
  }
  return { db, task };
}

// GET /tasks
app.get("/tasks", authenticate, async (req, res) => {
  const db = await readDb();
  res.json(db.tasks.filter((t) => t.owner === req.user.id).map(publicTask));
});

// POST /tasks  body: { description, completed }
app.post("/tasks", authenticate, async (req, res) => {
  const { description, completed = false } = req.body ?? {};

  if (!description?.trim()) {
    return res.status(400).json({ message: "Вкажіть текст нотатки" });
  }

  const db = await readDb();
  const task = {
    id: randomUUID(),
    description: description.trim(),
    completed: Boolean(completed),
    owner: req.user.id,
  };
  db.tasks.push(task);
  await saveDb();

  res.status(201).json(publicTask(task));
});

// PATCH /tasks/:id  body: { description?, completed? }
app.patch("/tasks/:id", authenticate, async (req, res) => {
  const { task } = await findOwnTask(req, res);
  if (!task) return;

  const { description, completed } = req.body ?? {};
  if (typeof description === "string" && description.trim()) {
    task.description = description.trim();
  }
  if (typeof completed === "boolean") {
    task.completed = completed;
  }
  await saveDb();

  res.json(publicTask(task));
});

// DELETE /tasks/:id
app.delete('/tasks/:id', authenticate, async (req, res) => {
  const { db, task } = await findOwnTask(req, res);
  if (!task) return;

  db.tasks = db.tasks.filter(t => t !== task);
  await saveDb();

  res.json(publicTask(task));
});

/* ---------- Помилки ---------- */

app.use((req, res) => {
  res.status(404).json({ message: 'Ресурс не знайдено' });
});

// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => {
  console.error(error);
  res
    .status(error.status ?? 500)
    .json({ message: error.status ? error.message : 'Помилка сервера' });
});

app.listen(PORT, () => {
  console.log(`API server: http://localhost:${PORT}`);
});
