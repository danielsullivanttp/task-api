const express = require("express");
const router = express.Router();
const { Op } = require("sequelize");
const Task  = require("../models/Task");

function requireTitle(req, res, next) {
  if (!req.body.title) {
    return res.status(400).json({ error: "title is required" });
  }
  next();
}

router.get("/", async (req, res) => {
  const { search, status, minPriority } = req.query;
  const where = {};

  if (status) {
    where.status = status; // exact match
  }
  if (search) {
    where.title = { [Op.iLike]: `%${search}%` }; // contains, case-insensitive
  }
  if (minPriority) {
    where.priority = { [Op.gte]: Number(minPriority) }; // greater than or equal
  }

  const tasks = await Task.findAll({ where });
  res.json(tasks);
});

router.post("/", requireTitle, async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
    next('/')
  } catch (err) {
    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({ error: err.errors[0].message, reason: "validation error" });
    }
    next(err); // hand anything unexpected to the central error handler
  }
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