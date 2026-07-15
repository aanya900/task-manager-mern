const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");

module.exports = (io) => {
  router.use(auth);
  const room = (req) => `user:${req.user.id}`;
  const notify = (req, type, task) => io.to(room(req)).emit("task-change", { type, task });

  router.get("/", async (req, res) => {
    const tasks = await Task.find({ owner: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  });

  router.post("/", async (req, res) => {
    try {
      const { title, description, status, dueDate } = req.body;
      if (!title?.trim()) return res.status(400).json({ message: "Task title is required." });
      const task = await Task.create({ title, description, status, dueDate: dueDate || null, owner: req.user.id });
      notify(req, "created", task); res.status(201).json(task);
    } catch { res.status(400).json({ message: "Could not create task." }); }
  });

  router.put("/:id", async (req, res) => {
    try {
      const { title, description, status, dueDate } = req.body;
      const task = await Task.findOneAndUpdate({ _id: req.params.id, owner: req.user.id }, { title, description, status, dueDate: dueDate || null }, { new: true, runValidators: true });
      if (!task) return res.status(404).json({ message: "Task not found." });
      notify(req, "updated", task); res.json(task);
    } catch { res.status(400).json({ message: "Could not update task." }); }
  });

  router.delete("/:id", async (req, res) => {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!task) return res.status(404).json({ message: "Task not found." });
    notify(req, "deleted", task); res.json({ message: "Task deleted." });
  });
  return router;
};
