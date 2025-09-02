import express from "express";
import { body } from "express-validator";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../controller/taskController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getTasks);

router.post(
  "/",
  protect,
  [body("title").notEmpty().withMessage("Title is required")],
  createTask
);

router.put("/:id", protect, updateTask);

router.delete("/:id", protect, deleteTask);

export default router;