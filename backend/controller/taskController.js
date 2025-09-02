import { validationResult } from "express-validator";
import Task from "../models/Task.js";

export const getTasks = async (req, res) => {
  const tasks = await Task.find({ createdBy: req.user._id });
  res.json(tasks);
};

export const createTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  const { title, status } = req.body;
  const task = await Task.create({ title, status, createdBy: req.user._id });
  res.status(201).json(task);
};

export const updateTask = async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    createdBy: req.user._id,
  });
  if (!task) return res.status(404).json({ message: "Task not found" });

  task.title = req.body.title ?? task.title;
  task.status = req.body.status ?? task.status;
  await task.save();

  res.json(task);
};

export const deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    createdBy: req.user._id,
  });
  if (!task) return res.status(404).json({ message: "Task not found" });

  res.json({ message: "Task deleted" });
};
