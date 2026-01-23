import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createTask,
  deleteTask,
  getTask,
  updateTask,
} from "../controllers/taskController.js";
const router = express.Router();

// task protexted router
router.get("/", protect, getTask);
router.post("/", protect, createTask);
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);

export default router;
