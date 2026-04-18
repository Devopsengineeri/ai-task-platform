import express from "express";
const router = express.Router();
import verifyToken from "../middlewares/auth.js";
import {
  getTasks,
  runTask,
  createTask,
  updateTask,
  deletedTask,
} from "../controllters/taskController.js";

// All task routes are protected
router.use(verifyToken);

router.get("/", getTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deletedTask);
router.post("/:id/run", runTask);

export default router;
