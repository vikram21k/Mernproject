const express = require("express");
const router = express.Router();
const Task = require("../models/task");


router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find({ isDeleted: false })
      .populate("lead", "name")
      .populate("assignedTo", "name")
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      isDeleted: false,
    })
      .populate("lead", "name")
      .populate("assignedTo", "name");

    if (!task)
      return res.status(404).json({ message: "Task not found" });

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.post("/", async (req, res) => {
  try {
    const { title, lead, assignedTo, dueDate, status } = req.body;

    const task = new Task({
      title,
      lead,
      assignedTo,
      dueDate,
      status,
    });

    const newTask = await task.save();

    const populatedTask = await Task.findById(newTask._id)
      .populate("lead", "name")
      .populate("assignedTo", "name");

    res.status(201).json(populatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const allowedUpdates = ["title", "lead", "assignedTo", "dueDate", "status"];

    const updates = {};
    allowedUpdates.forEach((key) => {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    });

    const updatedTask = await Task.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      updates,
      { new: true, runValidators: true }
    )
      .populate("lead", "name")
      .populate("assignedTo", "name");

    if (!updatedTask)
      return res.status(404).json({ message: "Task not found" });

    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Task.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );

    if (!deleted)
      return res.status(404).json({ message: "Task not found" });

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
