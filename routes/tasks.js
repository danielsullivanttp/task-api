const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// GET all tasks
router.get("/", async (req, res) => {
  const tasks = await Task.findAll();
  res.json(tasks);
});

// POST create a task
router.post("/", async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
});

// PATCH update a task
router.patch("/:id", async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });

  await task.update(req.body);
  res.json(task);
});

// DELETE remove a task
router.delete("/:id", async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });

  await task.destroy();
  res.json({ message: "Task deleted" });
});

module.exports = router;